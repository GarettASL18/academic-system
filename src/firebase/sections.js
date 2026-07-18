import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    orderBy,
    query,
    serverTimestamp,
    updateDoc,
    where
} from "firebase/firestore";

import { db } from "./config";

const sectionsRef = collection(db, "sections");

export async function addSection(section) {

    try {

        const docRef = await addDoc(

            sectionsRef,

            {

                ...section,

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

export async function getSections() {

    try {

        const q = query(

            sectionsRef,

            orderBy("createdAt", "desc")

        );

        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({

            id: doc.id,

            ...doc.data()

        }));

    }

    catch (error) {

        console.error(error);

        return [];

    }

}

export async function getSectionsByGrade(gradeId) {

    try {

        const q = query(

            sectionsRef,

            where("gradeId", "==", gradeId),

            orderBy("name", "asc")

        );

        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({

            id: doc.id,

            ...doc.data()

        }));

    }

    catch (error) {

        console.error(error);

        return [];

    }

}

export async function updateSection(id, section) {

    try {

        const sectionDoc = doc(db, "sections", id);

        await updateDoc(

            sectionDoc,

            {

                ...section,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteSection(id) {

    try {

        const sectionDoc = doc(db, "sections", id);

        await deleteDoc(sectionDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}