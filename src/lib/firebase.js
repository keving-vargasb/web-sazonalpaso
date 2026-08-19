const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

/** true only if .env is fully set; avoids crashing locally without credentials. */
export const firebaseReady = Boolean(config.apiKey && config.projectId)

let appPromise = null

/** Shared app instance so saveOrder() and initAnalytics() never call initializeApp() twice. */
function getApp() {
  if (!appPromise) {
    appPromise = import('firebase/app').then(({ initializeApp }) => initializeApp(config))
  }
  return appPromise
}

let dbPromise = null

/**
 * Loads Firebase only when someone submits the form.
 * That way the SDK (~300 kB) never enters the landing's initial load.
 */
function getDb() {
  if (!firebaseReady) throw new Error('firebase-not-configured')
  if (!dbPromise) {
    dbPromise = Promise.all([getApp(), import('firebase/firestore')]).then(
      ([app, { getFirestore }]) => getFirestore(app)
    )
  }
  return dbPromise
}

let analyticsPromise = null

/**
 * Lazily loads GA4 and caches the instance so the automatic page_view on boot and
 * later trackEvent() calls from CTA clicks share one connection. Resolves to null
 * without a measurement ID, or in environments the SDK can't measure in (blocked
 * storage, some browsers) — every caller treats a null result as a silent no-op.
 */
function getAnalyticsInstance() {
  if (!firebaseReady || !config.measurementId) return Promise.resolve(null)
  if (!analyticsPromise) {
    analyticsPromise = Promise.all([import('firebase/analytics'), getApp()]).then(
      async ([{ isSupported, getAnalytics }, app]) => ((await isSupported()) ? getAnalytics(app) : null)
    )
  }
  return analyticsPromise
}

/** Starts Google Analytics once the page has loaded. */
export async function initAnalytics() {
  await getAnalyticsInstance()
}

/**
 * Fires a GA4 event — used to mark WhatsApp CTA clicks as leads (event `generate_lead`)
 * so the funnel is visible in Analytics instead of only raw page views.
 */
export async function trackEvent(name, params) {
  const analytics = await getAnalyticsInstance()
  if (!analytics) return
  const { logEvent } = await import('firebase/analytics')
  logEvent(analytics, name, params)
}

/** Saves an order to the `pedidos` collection and returns its id. */
export async function saveOrder(order) {
  const db = await getDb()
  const { collection, addDoc, serverTimestamp } = await import('firebase/firestore')
  const ref = await addDoc(collection(db, 'pedidos'), {
    ...order,
    estado: 'nuevo',
    creado: serverTimestamp(),
    origen: 'landing',
  })
  return ref.id
}
