// Stub used ONLY by the single-file preview: fakes the save so the form's
// states can be seen without Firebase credentials.
export const firebaseReady = true

export async function saveOrder() {
  await new Promise((r) => setTimeout(r, 700))
  return 'demo'
}

export async function initAnalytics() {}

export async function trackEvent() {}
