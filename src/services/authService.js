// src/services/authService.js
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth';
import { auth } from './firebase.js';

export async function register(email, password) {
    const result = await createUserWithEmailAndPassword(
        auth, email.trim(), password,
    );
    return result.user;
}

export async function login(email, password) {
    const result = await signInWithEmailAndPassword(
        auth, email.trim(), password,
    );
    return result.user;
}

export function logout() {
    return signOut(auth);
}