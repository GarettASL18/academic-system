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

const studentGradesRef = collection(db, "studentGrades");

export async function addStudentGrade(studentGrade) {

    try {

        const docRef = await addDoc(studentGradesRef, {

            ...studentGrade,

            createdAt: serverTimestamp(),

            updatedAt: serverTimestamp()

        });

        return docRef.id;

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function getStudentGradesByEnrollmentAndActivities(

    enrollmentId,

    activityIds

) {

    try {

        const q = query(

            studentGradesRef,

            where("enrollmentId", "==", enrollmentId)

        );

        const snapshot = await getDocs(q);

        return snapshot.docs
            .map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            .filter(grade =>
                activityIds.includes(grade.activityId)
            );

    }

    catch (error) {

        console.error(error);

        return [];

    }

}

export async function getStudentGrades() {

    try {

        const q = query(

            studentGradesRef,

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

export async function getStudentGradesByEnrollment(enrollmentId) {

    try {

        const q = query(

            studentGradesRef,

            where("enrollmentId", "==", enrollmentId)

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

export async function getStudentGradesByActivity(activityId) {

    try {

        const q = query(

            studentGradesRef,

            where("activityId", "==", activityId)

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

export async function updateStudentGrade(id, studentGrade) {

    try {

        const gradeDoc = doc(db, "studentGrades", id);

        await updateDoc(gradeDoc, {

            ...studentGrade,

            updatedAt: serverTimestamp()

        });

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}

export async function deleteStudentGrade(id) {

    try {

        const gradeDoc = doc(db, "studentGrades", id);

        await deleteDoc(gradeDoc);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}
export async function saveStudentGrade(studentGrade) {

    try {

        const q = query(

            studentGradesRef,

            where("enrollmentId", "==", studentGrade.enrollmentId),

            where("activityId", "==", studentGrade.activityId)

        );

        const snapshot = await getDocs(q);

        if (snapshot.empty) {

            return await addStudentGrade(studentGrade);

        }

        const existing = snapshot.docs[0];

        await updateDoc(existing.ref, {

            ...studentGrade,

            updatedAt: serverTimestamp()

        });

        return existing.id;

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}