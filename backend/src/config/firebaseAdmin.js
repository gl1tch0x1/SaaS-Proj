import admin from "firebase-admin";

let firebaseApp;

function getPrivateKey() {
  const base64Key = process.env.FIREBASE_PRIVATE_KEY_BASE64;
  if (base64Key) {
    return Buffer.from(base64Key, "base64").toString("utf8");
  }

  const rawKey = process.env.FIREBASE_PRIVATE_KEY;
  if (!rawKey) return undefined;

  // Supports both quoted and unquoted env values with escaped newlines.
  const trimmed = rawKey.trim().replace(/^"(.*)"$/, "$1");
  return trimmed.replace(/\\n/g, "\n");
}

export function initFirebaseAdmin() {
  if (firebaseApp) return firebaseApp;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = getPrivateKey();

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Firebase admin env vars: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY (or FIREBASE_PRIVATE_KEY_BASE64)"
    );
  }

  try {
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey
      })
    });
  } catch (error) {
    throw new Error(
      `Failed to initialize Firebase Admin. Check FIREBASE_PRIVATE_KEY formatting. Original error: ${error.message}`
    );
  }

  return firebaseApp;
}

export function getDb() {
  initFirebaseAdmin();
  return admin.firestore();
}

export function getAuth() {
  initFirebaseAdmin();
  return admin.auth();
}
