
import {
    collection,
    addDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    doc,
    query,
    orderBy,
    limit,
    serverTimestamp
} from "firebase/firestore";

import { db } from "./config";

const studentsCollection = collection(db, "students");

/* ============================================
   GENERAR CÓDIGO
============================================ */

async function generateStudentCode() {

    const q = query(
        studentsCollection,
        orderBy("code", "desc"),
        limit(1)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {

        return "EST-0001";

    }

    const lastCode = snapshot.docs[0].data().code;

    if (!lastCode) {

        return "EST-0001";

    }

    const lastNumber = parseInt(
        lastCode.replace("EST-", "")
    );

    return `EST-${String(lastNumber + 1).padStart(4, "0")}`;

}

/* ============================================
   CREAR
============================================ */

export async function addStudent(student) {

    const code = await generateStudentCode();

    const docRef = await addDoc(

        studentsCollection,

        {

            ...student,

            code,

            status: "Activo",

            createdAt: serverTimestamp(),

            updatedAt: serverTimestamp()

        }

    );

    return docRef.id;

}

/* ============================================
   LISTAR
============================================ */

export async function getStudents() {

    const snapshot = await getDocs(
        studentsCollection
    );

    return snapshot.docs.map(doc => ({

        id: doc.id,

        ...doc.data()

    }));

}

/* ============================================
   EDITAR
============================================ */

export async function updateStudent(id, student) {

    const studentRef = doc(

        db,

        "students",

        id

    );

    await updateDoc(

        studentRef,

        {

            ...student,

            updatedAt: serverTimestamp()

        }

    );

}

/* ============================================
   ELIMINAR
============================================ */

export async function deleteStudent(id) {

    const studentRef = doc(

        db,

        "students",

        id

    );

    await deleteDoc(studentRef);

}

