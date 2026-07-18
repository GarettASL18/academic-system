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

const subjectsRef = collection(db, "subjects");

export async function addSubject(subject) {

    try {

        const docRef = await addDoc(

            subjectsRef,

            {

                ...subject,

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

export async function getSubjects() {

    try {

        const q = query(

            subjectsRef,

            orderBy("createdAt", "desc")

        );

        const snapshot = await getDocs(q);

        return snapshot.docs.map((doc) => ({

            id: doc.id,

            ...doc.data()

        }));

    }

    catch (error) {

        console.error(error);

        return [];

    }

}

export async function updateSubject(id, subject) {

    try {

        const subjectDoc = doc(db, "subjects", id);

        await updateDoc(

            subjectDoc,

            {

                ...subject,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function getSubjectsByGrade(gradeId) {

    try {

        const q = query(
            subjectsRef,
            where("gradeId", "==", gradeId),
            orderBy("name", "asc")
        );

        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

    } catch (error) {

        console.error(error);
        return [];

    }

}

export async function deleteSubject(id) {

    try {

        const subjectDoc = doc(db, "subjects", id);

        await deleteDoc(subjectDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}