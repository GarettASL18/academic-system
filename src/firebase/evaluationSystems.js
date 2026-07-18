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

const evaluationSystemsRef = collection(db, "evaluationSystems");

export async function addEvaluationSystems(evaluationSystems) {

    try {

        const docRef = await addDoc(

            evaluationSystemsRef,

            {

                ...evaluationSystems,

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

export async function getEvaluationSystems() {

    try {

        const q = query(

    evaluationSystemsRef,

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

export async function updateEvaluationSystems(id, evaluationSystems) {

    try {

        const evaluationSystemsDoc = doc(db, "evaluationSystems", id);

        await updateDoc(

            evaluationSystemsDoc,

            {

                ...evaluationSystems,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteEvaluationSystems(id) {

    try {

        const evaluationSystemsDoc = doc(db, "evaluationSystems", id);

        await deleteDoc(evaluationSystemsDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}