import {
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import { auth } from "./config";

export async function login(email, password) {

    try {

        const userCredential =
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        return userCredential.user;

    } catch (error) {

        console.error("Error al iniciar sesión:", error);

        throw error;

    }

}

export async function logout() {

    try {

        await signOut(auth);

    } catch (error) {

        console.error("Error al cerrar sesión:", error);

        throw error;

    }

}