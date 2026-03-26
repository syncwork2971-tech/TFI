// SERVER ONLY — never import in any 'use client' file
import { initializeApp, getApps, cert } from 'firebase-admin/app'
import { getFirestore, Firestore } from 'firebase-admin/firestore'

let app;
let db: Firestore | null = null;

try {
  if (process.env.FIREBASE_PRIVATE_KEY && !process.env.FIREBASE_PRIVATE_KEY.includes('placeholder')) {
    
    // Aggressively remove any literal quotes and replace literal \n with actual newlines
    const formattedKey = process.env.FIREBASE_PRIVATE_KEY
      .replace(/\\n/g, '\n')
      .replace(/"/g, '')
      .trim();
    
    app = getApps().length === 0
      ? initializeApp({
          credential: cert({
            projectId: process.env.FIREBASE_PROJECT_ID!,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL!,
            privateKey: formattedKey,
          }),
        })
      : getApps()[0]

    db = getFirestore(app)
  }
} catch (error) {
  console.warn('Firebase Admin initialization skipped:', error)
}

export const adminDb = db as Firestore
