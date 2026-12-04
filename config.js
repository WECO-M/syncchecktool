/* IORA Group · SyncCheck configuration.
   FIREBASE_CONFIG: null = local mode (no login, reads ..\local\data.local.js on this laptop only).
   With the Firebase web config below the login is ON. The config is safe to publish: it only identifies the project,
   the Firestore rules protect the data. Never put data in this folder. */
window.SC_CONFIG = {
 FIREBASE_CONFIG: {
  apiKey: "AIzaSyCs9m6us8WObOXUSmgVpPUnUp6wOKqHflg",
  authDomain: "syncchecktool.firebaseapp.com",
  projectId: "syncchecktool",
  storageBucket: "syncchecktool.firebasestorage.app",
  messagingSenderId: "604899321151",
  appId: "1:604899321151:web:75acea86df705855ec5f8a"
 },
 ADMIN_EMAIL: "ng_thianwei@iora.com.my",
 LOCAL_DATA: "../local/data.local.js",
 // EPC history search (Google Apps Script web app, source in histapi\Code.gs). It checks the SyncCheck sign-in and
 // permissions itself, so the address is safe to publish. Empty = the EPC history tab says it is being set up.
 HIST_API: "https://script.google.com/macros/s/AKfycbwpx4o1alwH49ZJfU2MiK0yVKgsYZFEbRvxR8Cetij33CRJd0ZhY4EHhEGc840hzd-WeQ/exec",
 // 6-digit email code for new sign-ups (Google Apps Script web app "SyncCheck email code", source in emailcode\Code.gs).
 // It checks the Firebase sign-in itself and only ever emails the signed-in person's own address. Empty = no code step.
 EMAIL_CODE_URL: "https://script.google.com/macros/s/AKfycbwaxlG66uhUAbv-5z0DAIdOsADOeIJDQR8Bwabfr58JMMXbMR1Zx259H13KVMT9fMLfTw/exec",
};
