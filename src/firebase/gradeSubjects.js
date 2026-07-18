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

const gradeSubjectsRef = collection(
    db,
    "gradeSubjects"
);

export async function addGradeSubject(gradeSubject) {

    try {

        const docRef = await addDoc(

            gradeSubjectsRef,

            {

                ...gradeSubject,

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

export async function getGradeSubjects() {

    try {

        const q = query(

            gradeSubjectsRef,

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

export async function getGradeSubjectsByGrade(gradeId) {

    try {

        const q = query(

            gradeSubjectsRef,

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

export async function updateGradeSubject(

    id,

    gradeSubject

) {

    try {

        const gradeSubjectDoc = doc(

            db,

            "gradeSubjects",

            id

        );

        await updateDoc(

            gradeSubjectDoc,

            {

                ...gradeSubject,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteGradeSubject(id) {

    try {

        const gradeSubjectDoc = doc(

            db,

            "gradeSubjects",

            id

        );

        await deleteDoc(

            gradeSubjectDoc

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}