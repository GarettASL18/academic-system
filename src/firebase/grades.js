import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc
} from "firebase/firestore";

import { db } from "./config";

const gradesRef = collection(db, "grades");

export async function addGrade(grade) {

    try {

        const docRef = await addDoc(

            gradesRef,

            {

                ...grade,

                createdAt: serverTimestamp(),

                updatedAt: serverTimestamp()

            }

        );

        return docRef.id;

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function getGrades() {

    try {

        const q = query(

    gradesRef,

    orderBy("createdAt", "desc")

);

        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({

            id: doc.id,

            ...doc.data()

        }));

    }

    catch (error) {

    console.error("Error obteniendo grados:", error);

    return [];

}

}

export async function updateGrade(id, grade) {

    try {

        const gradeDoc = doc(db, "grades", id);

        await updateDoc(

            gradeDoc,

            {

                ...grade,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteGrade(id) {

    try {

        const gradeDoc = doc(db, "grades", id);

        await deleteDoc(gradeDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}