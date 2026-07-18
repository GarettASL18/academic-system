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
import { where } from "firebase/firestore";

export async function getEnrollmentsByClass(
    schoolYearId,
    gradeId,
    sectionId
) {
    try {
        const q = query(
            enrollmentsRef,
            where("schoolYearId", "==", schoolYearId),
            where("gradeId", "==", gradeId),
            where("sectionId", "==", sectionId)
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

const enrollmentsRef = collection(db, "enrollments");

export async function addEnrollment(enrollment) {

    try {

        const docRef = await addDoc(

            enrollmentsRef,

            {

                ...enrollment,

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

export async function getEnrollments() {

    try {

        const q = query(

            enrollmentsRef,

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

export async function updateEnrollment(id, enrollment) {

    try {

        const enrollmentDoc = doc(db, "enrollments", id);

        await updateDoc(

            enrollmentDoc,

            {

                ...enrollment,

                updatedAt: serverTimestamp()

            }

        );

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteEnrollment(id) {

    try {

        const enrollmentDoc = doc(db, "enrollments", id);

        await deleteDoc(enrollmentDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function getEnrollmentByStudent(
    schoolYearId,
    gradeId,
    sectionId,
    studentId
) {

    try {

        const q = query(

            enrollmentsRef,

            where("schoolYearId", "==", schoolYearId),

            where("gradeId", "==", gradeId),

            where("sectionId", "==", sectionId),

            where("studentId", "==", studentId)

        );

        const snapshot = await getDocs(q);

        if (snapshot.empty) return null;

        return {

            id: snapshot.docs[0].id,

            ...snapshot.docs[0].data()

        };

    }

    catch (error) {

        console.error(error);

        return null;

    }

}