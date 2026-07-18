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

const teachersRef = collection(

    db,

    "teachers"

);

export async function addTeacher(teacher) {

    try {

        const docRef = await addDoc(

            teachersRef,

            {

                ...teacher,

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

export async function getTeachers() {

    try {

        const q = query(

            teachersRef,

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

export async function updateTeacher(id, teacher) {

    try {

        const teacherDoc = doc(

            db,

            "teachers",

            id

        );

        await updateDoc(

            teacherDoc,

            {

                ...teacher,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteTeacher(id) {

    try {

        const teacherDoc = doc(

            db,

            "teachers",

            id

        );

        await deleteDoc(teacherDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}