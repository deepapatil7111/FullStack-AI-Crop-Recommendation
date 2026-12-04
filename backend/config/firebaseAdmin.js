
import { createRequire } from "module";
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const require = createRequire(import.meta.url);

const serviceAccount = require("./serviceAccountKey.json");

const firebaseAdminApp =
  getApps().length === 0
    ? initializeApp({
        credential: cert(serviceAccount)
      })
    : getApps()[0];

export const adminAuth = getAuth(firebaseAdminApp);

console.log("Firebase Admin initialized successfully!");
