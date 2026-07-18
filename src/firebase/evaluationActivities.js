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

const evaluationActivitiesRef = collection(
    db,
    "evaluationActivities"
);

export async function getActivitiesByPeriod(
    evaluationSystemId,
    period
) {

    try {

        console.log("Buscando actividades:", {
            evaluationSystemId,
            period,
            periodType: typeof period
        });

        const q = query(

            evaluationActivitiesRef,

            where(
                "evaluationSystemId",
                "==",
                evaluationSystemId
            ),

            where(
                "period",
                "==",
                Number(period)
            ),

            orderBy("order", "asc")

        );

        const snapshot = await getDocs(q);

        console.log(
            "Actividades encontradas:",
            snapshot.docs.length
        );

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

export async function addEvaluationActivity(evaluationActivity) {

    try {

        const docRef = await addDoc(

            evaluationActivitiesRef,

            {

                ...evaluationActivity,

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

export async function getEvaluationActivities() {

    try {

        const q = query(

            evaluationActivitiesRef,

            orderBy("order", "asc")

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

export async function getActivitiesBySystem(
    evaluationSystemId
) {

    try {

        const q = query(

            evaluationActivitiesRef,

            where(
                "evaluationSystemId",
                "==",
                evaluationSystemId
            ),

            orderBy("period", "asc"),

            orderBy("order", "asc")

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

export async function updateEvaluationActivity(
    id,
    evaluationActivity
) {

    try {

        const evaluationActivityDoc = doc(
            db,
            "evaluationActivities",
            id
        );

        await updateDoc(

            evaluationActivityDoc,

            {

                ...evaluationActivity,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteEvaluationActivity(id) {

    try {

        const evaluationActivityDoc = doc(
            db,
            "evaluationActivities",
            id
        );

        await deleteDoc(
            evaluationActivityDoc
        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}