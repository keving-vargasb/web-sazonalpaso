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

/**
 * Starts Google Analytics once the page has loaded. Silently no-ops without a
 * measurement ID (Analytics not yet linked in the Firebase console) or in
 * environments the SDK can't measure in (e.g. blocked storage, some browsers).
 */
export async function initAnalytics() {
  if (!firebaseReady || !config.measurementId) return
  const [{ isSupported, getAnalytics }, app] = await Promise.all([
    import('firebase/analytics'),
    getApp(),
  ])
  if (await isSupported()) getAnalytics(app)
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
