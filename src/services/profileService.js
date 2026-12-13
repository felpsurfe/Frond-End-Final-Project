import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase.js';

export async function getProfile(uid) {
    const snapshot = await getDoc(doc(db, 'users', uid));
    return snapshot.exists() ? snapshot.data() : null;
}

export async function saveProfile(uid, fields) {
    const profileRef = doc(db, 'users', uid);
    await setDoc(profileRef, fields, { merge: true });
}