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

const schoolYearsRef = collection(db, "schoolYears");

export async function addSchoolYear(schoolYear) {

    try {

        const docRef = await addDoc(

            schoolYearsRef,

            {

                ...schoolYear,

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
export async function getSchoolYears() {

    try {

        const q = query(

            schoolYearsRef,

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

export async function updateSchoolYear(id, schoolYear) {

    try {

        const schoolYearDoc = doc(db, "schoolYears", id);

        await updateDoc(

            schoolYearDoc,

            {

                ...schoolYear,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteSchoolYear(id) {

    try {

        const schoolYearDoc = doc(db, "schoolYears", id);

        await deleteDoc(schoolYearDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}