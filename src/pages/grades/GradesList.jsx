import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import PageHeader from "../../components/layout/PageHeader";
import SelectInput from "../../components/ui/SelectInput";
import Button from "../../components/ui/Button";

import { getSchoolYears } from "../../firebase/schoolYears";
import { getGrades } from "../../firebase/grades";
import { getSectionsByGrade } from "../../firebase/sections";
import { getSubjectsByGrade } from "../../firebase/subjects";
import { getEnrollmentsByClass } from "../../firebase/enrollments";
import { getStudentsByIds } from "../../firebase/students";
import { getActivitiesByPeriod } from "../../firebase/evaluationActivities";
import { getStudentGradesByEnrollment } from "../../firebase/studentGrades";
import { saveStudentGrade } from "../../firebase/studentGrades";
import { getStudentGradesByEnrollmentAndActivities} 
  from "../../firebase/studentGrades";
export default function GradesList() {

    const [schoolYears, setSchoolYears] = useState([]);
    const [grades, setGrades] = useState([]);
    const [sections, setSections] = useState([]);
    const [subjects, setSubjects] = useState([]);

    const [students, setStudents] = useState([]);
    const [activities, setActivities] = useState([]);

    const [gradesData, setGradesData] = useState({});

    const [filters, setFilters] = useState({

        schoolYearId: "",

        gradeId: "",

        sectionId: "",

        gradeSubjectId: "",

        period: "1"

    });

    useEffect(() => {

        loadData();

    }, []);

    async function loadData() {

        try {

            const years = await getSchoolYears();

            const gradesData = await getGrades();

            setSchoolYears(years);

            setGrades(gradesData);

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar los datos.");

        }

    }

    async function handleChange(e) {

        const { name, value } = e.target;

        const newFilters = {

            ...filters,

            [name]: value

        };

        if (name === "gradeId") {

            newFilters.sectionId = "";

            newFilters.gradeSubjectId = "";

            setSections([]);

            setSubjects([]);

            try {

                const sectionsData = await getSectionsByGrade(value);

                const subjectsData = await getSubjectsByGrade(value);

                setSections(sectionsData);

                setSubjects(subjectsData);

            }

            catch (error) {

                console.error(error);

                toast.error("No se pudieron cargar las secciones.");

            }

        }

        setFilters(newFilters);

    }

    function handleGradeChange(studentId, activityId, value, maxPoints) {

    let score = value === "" ? "" : Number(value);

    if (score !== "" && score < 0) score = 0;

    if (score !== "" && score > maxPoints) {

        score = maxPoints;

    }

    setGradesData(prev => ({

        ...prev,

        [studentId]: {

            ...prev[studentId],

            [activityId]: score

        }

    }));

}
    function calculateFinalGrade(studentId) {

    const studentGrades = gradesData[studentId];

    if (!studentGrades) return "0.00";

    let total = 0;

    activities.forEach(activity => {

        total += Number(

            studentGrades[activity.id] ?? 0

        );

    });

    return total.toFixed(2);

}

    async function handleSearch() {

        if (!filters.schoolYearId) {

            toast.error("Seleccione un año escolar.");

            return;

        }

        if (!filters.gradeId) {

            toast.error("Seleccione un grado.");

            return;

        }

        if (!filters.sectionId) {

            toast.error("Seleccione una sección.");

            return;

        }

        if (!filters.gradeSubjectId) {

            toast.error("Seleccione una materia.");

            return;

        }

        try {

            const enrollments = await getEnrollmentsByClass(

                filters.schoolYearId,

                filters.gradeId,

                filters.sectionId

            );

            if (!enrollments.length) {

                setStudents([]);

                setActivities([]);

                toast("No existen estudiantes matriculados.");

                return;

            }

            const ids = enrollments.map(

                enrollment => enrollment.studentId

            );

            const studentsData = await getStudentsByIds(ids);

            const studentsWithEnrollment = studentsData.map(student => {

    const enrollment = enrollments.find(

        e => e.studentId === student.id

    );

    return {

        ...student,

        enrollmentId: enrollment.id

    };

});

            const selectedSubject = subjects.find(

                subject => subject.id === filters.gradeSubjectId

            );

            if (!selectedSubject?.evaluationSystemId) {

                toast.error(

                    "La materia no tiene un sistema de evaluación asignado."

                );

                return;

            }

            const activitiesData = await getActivitiesByPeriod(

                selectedSubject.evaluationSystemId,

                filters.period

            );

            console.log("Materia:", selectedSubject);

console.log("Sistema:", selectedSubject.evaluationSystemId);

console.log("Parcial:", filters.period);

console.log("Actividades:", activitiesData);

            setStudents(studentsWithEnrollment);

            const gradesObject = {};

for (const student of studentsWithEnrollment) {

    const grades = await getStudentGradesByEnrollmentAndActivities(

    student.enrollmentId,

    activitiesData.map(activity => activity.id)

);
    gradesObject[student.id] = {};

    grades.forEach(grade => {

        gradesObject[student.id][grade.activityId] = grade.score;

    });

}

setGradesData(gradesObject);

            setActivities(activitiesData);

            toast.success(

                `${studentsData.length} estudiante(s) encontrados.`

            );

        }

        catch (error) {

            console.error(error);

            toast.error(

                "No se pudieron cargar los estudiantes."

            );

        }

    }
async function handleSaveGrades() {

    try {

        for (const student of students) {

            const studentScores = gradesData[student.id];

            if (!studentScores) continue;

            for (const activity of activities) {

                const score = studentScores[activity.id];

                if (score === "" || score === undefined) continue;

                await saveStudentGrade({

                    enrollmentId: student.enrollmentId,

                    activityId: activity.id,

                    score: Number(score)

                });

            }

        }

        toast.success("Calificaciones guardadas correctamente.");

    }

    catch (error) {

        console.error(error);

        toast.error("No se pudieron guardar las calificaciones.");

    }

}  

return (

    <>

        <PageHeader
            title="Calificaciones"
            description="Registro y consulta de calificaciones."
        />

        <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">

                <SelectInput
                    label="Año escolar"
                    name="schoolYearId"
                    value={filters.schoolYearId}
                    onChange={handleChange}
                >

                    <option value="">
                        Seleccione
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

                </SelectInput>

                <SelectInput
                    label="Grado"
                    name="gradeId"
                    value={filters.gradeId}
                    onChange={handleChange}
                >

                    <option value="">
                        Seleccione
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

                </SelectInput>

                <SelectInput
                    label="Sección"
                    name="sectionId"
                    value={filters.sectionId}
                    onChange={handleChange}
                >

                    <option value="">
                        Seleccione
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

                </SelectInput>

                <SelectInput
                    label="Materia"
                    name="gradeSubjectId"
                    value={filters.gradeSubjectId}
                    onChange={handleChange}
                >

                    <option value="">
                        Seleccione
                    </option>

                    {

                        subjects.map(subject => (

                            <option
                                key={subject.id}
                                value={subject.id}
                            >

                                {subject.name}

                            </option>

                        ))

                    }

                </SelectInput>

                <SelectInput
                    label="Parcial"
                    name="period"
                    value={filters.period}
                    onChange={handleChange}
                >

                    <option value="1">
                        I Parcial
                    </option>

                    <option value="2">
                        II Parcial
                    </option>

                    <option value="3">
                        III Parcial
                    </option>

                    <option value="4">
                        IV Parcial
                    </option>

                </SelectInput>

            </div>

            <div className="mt-6 flex justify-end">

                <Button onClick={handleSearch}>

                    Buscar estudiantes

                </Button>

            </div>

        </div>

        {

            students.length > 0 && (

                <div className="mt-6 rounded-2xl border bg-white shadow-sm">

                    <div className="border-b p-4">

                        <h3 className="text-lg font-semibold">

                            Registro de Calificaciones

                        </h3>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="min-w-full border-collapse">

                            <thead>

                                <tr className="bg-gray-100">

                                    <th className="border p-3">

                                        Código

                                    </th>

                                    <th className="border p-3">

                                        Estudiante

                                    </th>

                                    {

                                        activities.map(activity => (

                                            <th
                                                key={activity.id}
                                                className="border p-3 text-center whitespace-nowrap"
                                            >

                                                <div className="flex flex-col">

                                                    <span>

                                                        {activity.name}

                                                    </span>

                                                    <span className="text-xs text-gray-500">

                                                        {activity.points} pts

                                                    </span>

                                                </div>

                                            </th>

                                        ))

                                    }

                                    <th className="border p-3 bg-blue-50">

                                        Calificación Final

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    students.map(student => (

                                        <tr
                                            key={student.id}
                                            className="hover:bg-gray-50"
                                        >

                                            <td className="border p-2">

                                                {student.code}

                                            </td>

                                            <td className="border p-2 font-medium whitespace-nowrap">

                                                {student.fullName}

                                            </td>

                                            {

                                                activities.map(activity => (

                                                    <td
                                                        key={activity.id}
                                                        className="border p-2 text-center"
                                                    >

                                                        <input

                                                            type="number"

                                                            min="0"

                                                            max={activity.points}

                                                            value={
                                                                gradesData[student.id]?.[activity.id] ?? ""
                                                            }

                                                            onChange={(e) =>
    handleGradeChange(
        student.id,
        activity.id,
        e.target.value,
        activity.points
    )
}

                                                            className="w-20 rounded border px-2 py-1 text-center focus:border-blue-500 focus:outline-none"

                                                        />

                                                    </td>

                                                ))

                                            }

                                            <td className="border p-2 text-center font-bold bg-blue-50">

                                                {calculateFinalGrade(student.id)}

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                    <div className="flex justify-end border-t p-4">

                        <Button
    onClick={handleSaveGrades}
>

    Guardar calificaciones

</Button>
                    </div>

                </div>

            )

        }

    </>

);

} 
 

