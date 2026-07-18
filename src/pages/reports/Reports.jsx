import { useEffect, useState } from "react";

import { getSchoolYears } from "../../firebase/schoolYears";
import { getGrades } from "../../firebase/grades";
import { getSectionsByGrade } from "../../firebase/sections";
import {
    getEnrollmentsByClass
} from "../../firebase/enrollments";
import {
    getStudentReport
} from "../../firebase/reports";
import {
    getStudentsByIds
} from "../../firebase/students";

import StudentReport from "../../components/reports/StudentReport";

export default function Reports() {

    const [schoolYears, setSchoolYears] = useState([]);
    const [grades, setGrades] = useState([]);
    const [sections, setSections] = useState([]);
    const [students, setStudents] = useState([]);

    const [schoolYearId, setSchoolYearId] = useState("");
    const [gradeId, setGradeId] = useState("");
    const [sectionId, setSectionId] = useState("");
    const [studentId, setStudentId] = useState("");

    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        loadInitialData();

    }, []);

    useEffect(() => {

        async function loadSections() {

            setSectionId("");
            setStudentId("");
            setReport(null);
            setStudents([]);

            if (!gradeId) {

                setSections([]);
                return;

            }

            const data = await getSectionsByGrade(gradeId);

            setSections(data);

        }

        loadSections();

    }, [gradeId]);

    useEffect(() => {

        async function loadStudents() {

            setStudentId("");
            setReport(null);

            if (

                !schoolYearId ||
                !gradeId ||
                !sectionId

            ) {

                setStudents([]);
                return;

            }

            const enrollments =
                await getEnrollmentsByClass(

                    schoolYearId,
                    gradeId,
                    sectionId

                );

            if (!enrollments.length) {

                setStudents([]);
                return;

            }

            const ids = enrollments.map(

                enrollment => enrollment.studentId

            );

            const studentsData =
                await getStudentsByIds(ids);

            const merged = enrollments.map(

                enrollment => {

                    const student =
                        studentsData.find(

                            s => s.id === enrollment.studentId

                        );

                    return {

                        ...enrollment,

                        code: student?.code || "",

                        fullName: student?.fullName || ""

                    };

                }

            );

            setStudents(merged);

        }

        loadStudents();

    }, [

        schoolYearId,
        gradeId,
        sectionId

    ]);

    async function loadInitialData() {

        const [

            years,
            gradesData

        ] = await Promise.all([

            getSchoolYears(),
            getGrades()

        ]);

        setSchoolYears(years);
        setGrades(gradesData);

    }

    async function generateReport() {

        if (

            !schoolYearId ||
            !gradeId ||
            !sectionId ||
            !studentId

        ) {

            alert("Seleccione todos los filtros.");
            return;

        }

        try {

            setLoading(true);

            const data =
                await getStudentReport(

                    schoolYearId,
                    gradeId,
                    sectionId,
                    studentId

                );

            setReport(data);

        }

        catch (error) {

            console.error(error);
            alert("No fue posible generar el reporte.");

        }

        finally {

            setLoading(false);

        }

    }

        return (

        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">

                Reporte Académico

            </h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

                <select
                    value={schoolYearId}
                    onChange={(e) => {

                        setSchoolYearId(e.target.value);
                        setGradeId("");
                        setSectionId("");
                        setStudentId("");
                        setSections([]);
                        setStudents([]);
                        setReport(null);

                    }}
                    className="border rounded p-2"
                >

                    <option value="">

                        Año Escolar

                    </option>

                    {

                        schoolYears.map(year => (

                            <option
                                key={year.id}
                                value={year.id}
                            >

                                {year.name}

                            </option>

                        ))

                    }

                </select>

                <select
                    value={gradeId}
                    disabled={!schoolYearId}
                    onChange={(e) => {

                        setGradeId(e.target.value);

                    }}
                    className="border rounded p-2"
                >

                    <option value="">

                        Grado

                    </option>

                    {

                        grades.map(grade => (

                            <option
                                key={grade.id}
                                value={grade.id}
                            >

                                {grade.name}

                            </option>

                        ))

                    }

                </select>

                <select
                    value={sectionId}
                    disabled={!gradeId}
                    onChange={(e) => {

                        setSectionId(e.target.value);

                    }}
                    className="border rounded p-2"
                >

                    <option value="">

                        Sección

                    </option>

                    {

                        sections.map(section => (

                            <option
                                key={section.id}
                                value={section.id}
                            >

                                {section.name}

                            </option>

                        ))

                    }

                </select>

                <select
                    value={studentId}
                    disabled={!sectionId}
                    onChange={(e) => {

                        setStudentId(e.target.value);

                    }}
                    className="border rounded p-2"
                >

                    <option value="">

                        Estudiante

                    </option>

                    {

                        students.map(student => (

                            <option
                                key={student.studentId}
                                value={student.studentId}
                            >

                                {student.code} - {student.fullName}

                            </option>

                        ))

                    }

                </select>

            </div>

            <button

                onClick={generateReport}

                disabled={

                    loading ||

                    !schoolYearId ||

                    !gradeId ||

                    !sectionId ||

                    !studentId

                }

                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"

            >

                {

                    loading

                        ? "Generando..."

                        : "Generar Reporte"

                }

            </button>

            {

                report && (

                    <div className="mt-8">

                        <StudentReport

                            student={report.student}
                            enrollment={report.enrollment}
                            subjects={report.subjects}
                            average={report.average}

                        />

                    </div>

                )

            }

        </div>

    );

}