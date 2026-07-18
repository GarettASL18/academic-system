import {
    collection,
    getDocs,
    query,
    where
} from "firebase/firestore";

import { db } from "./config";

import { getEnrollmentByStudent } from "./enrollments";
import { getSubjectsByGrade } from "./subjects";
import { getActivitiesBySystem } from "./evaluationActivities";
import { getStudentGradesByEnrollment } from "./studentGrades";

const studentsRef = collection(db, "students");

export async function getStudentReport(

    schoolYearId,
    gradeId,
    sectionId,
    studentId

) {

    try {

        // ===============================
        // BUSCAR MATRÍCULA
        // ===============================

        const enrollment = await getEnrollmentByStudent(

            schoolYearId,
            gradeId,
            sectionId,
            studentId

        );

        if (!enrollment) {

            throw new Error(
                "No se encontró la matrícula del estudiante."
            );

        }

        // ===============================
        // BUSCAR ESTUDIANTE
        // ===============================

        const studentQuery = query(

            studentsRef,

            where("id", "==", studentId)

        );

        const studentSnapshot = await getDocs(studentQuery);

        if (studentSnapshot.empty) {

            throw new Error(
                "No se encontró el estudiante."
            );

        }

        const student = {

            id: studentSnapshot.docs[0].id,

            ...studentSnapshot.docs[0].data()

        };

        // ===============================
        // MATERIAS DEL GRADO
        // ===============================

        const subjects =
            await getSubjectsByGrade(gradeId);

        // ===============================
        // TODAS LAS NOTAS DEL ALUMNO
        // ===============================

        const grades =
            await getStudentGradesByEnrollment(
                enrollment.id
            );

        const reportSubjects = [];

        // ===============================
        // RECORRER CADA MATERIA
        // ===============================

        for (const subject of subjects) {

            const activities =
                await getActivitiesBySystem(
                    subject.evaluationSystemId
                );

            const periodTotals = {

                1: 0,
                2: 0,
                3: 0,
                4: 0

            };

            // ===========================
            // RECORRER ACTIVIDADES
            // ===========================

            for (const activity of activities) {

                const grade = grades.find(

                    g =>
                        g.activityId === activity.id

                );

                if (!grade) continue;

                const score =
                    Number(grade.score) || 0;

                periodTotals[
                    activity.period
                ] += score;

            }

            // ===========================
            // NOTA FINAL
            // ===========================

            const finalGrade = Number(

                (

                    (

                        periodTotals[1] +

                        periodTotals[2] +

                        periodTotals[3] +

                        periodTotals[4]

                    ) / 4

                ).toFixed(2)

            );

            reportSubjects.push({

                id: subject.id,

                name: subject.name,

                teacherName:
                    subject.teacherName,

                period1:
                    periodTotals[1],

                period2:
                    periodTotals[2],

                period3:
                    periodTotals[3],

                period4:
                    periodTotals[4],

                finalGrade

            });

        }

        // ===============================
        // PROMEDIO GENERAL
        // ===============================

        let average = 0;

        if (reportSubjects.length > 0) {

            average =

                reportSubjects.reduce(

                    (total, subject) =>

                        total +
                        subject.finalGrade,

                    0

                ) /

                reportSubjects.length;

        }

        average = Number(
            average.toFixed(2)
        );

        return {

            student,

            enrollment,

            subjects: reportSubjects,

            average

        };

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}