import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import * as enrollmentApi from "../../firebase/enrollments";

import { getStudents } from "../../firebase/students";
import { getSchoolYears } from "../../firebase/schoolYears";
import { getGrades } from "../../firebase/grades";
import { getSections } from "../../firebase/sections";

export default function EnrollmentForm({

    enrollment = null,

    onSaved,

    onCancel

}) {

    const editing = enrollment !== null;

    const [students, setStudents] = useState([]);

    const [schoolYears, setSchoolYears] = useState([]);

    const [grades, setGrades] = useState([]);

    const [sections, setSections] = useState([]);

    const [formData, setFormData] = useState({

        studentId: enrollment?.studentId ?? "",

        schoolYearId: enrollment?.schoolYearId ?? "",

        gradeId: enrollment?.gradeId ?? "",

        sectionId: enrollment?.sectionId ?? "",

        status: enrollment?.status ?? "Activo"

    });

useEffect(() => {

    async function loadData() {

        const studentsData = await getStudents();

        const schoolYearsData = await getSchoolYears();

        const gradesData = await getGrades();

        const sectionsData = await getSections();

        setStudents(studentsData);

        setSchoolYears(schoolYearsData);

        setGrades(gradesData);

        setSections(sectionsData);

    }

    loadData();

}, []);

function handleChange(e) {

    const { name, value } = e.target;

    let updatedData = {

        ...formData,

        [name]: value

    };

    if (name === "schoolYearId") {

        updatedData.gradeId = "";

        updatedData.sectionId = "";

    }

    if (name === "gradeId") {

        updatedData.sectionId = "";

    }

    setFormData(updatedData);

}


const filteredGrades = grades.filter(

    (grade) =>

        grade.schoolYearId === formData.schoolYearId

);
const filteredSections = sections.filter(

    (section) =>

        section.gradeId === formData.gradeId

);

async function handleSubmit(e) {

    e.preventDefault();

    try {

        if (editing) {

            await enrollmentApi.updateEnrollment(

                enrollment.id,

                formData

            );

            toast.success("Matrícula actualizada.");

        }

        else {

            await enrollmentApi.addEnrollment(formData);

            toast.success("Matrícula registrada.");

        }

        onSaved?.();

    }

    catch (error) {

        console.error(error);

        toast.error("Ocurrió un error.");

    }

}
return (

    <form
        onSubmit={handleSubmit}
        className="space-y-8"
    >

        <div>

            <h3 className="mb-4 text-lg font-semibold text-gray-800">

                Información de la matrícula

            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <SelectInput

                    label="Estudiante"

                    name="studentId"

                    value={formData.studentId}

                    onChange={handleChange}

                >

                    <option value="">

                        Seleccione un estudiante

                    </option>

                    {

                        students.map((student) => (

                            <option

                                key={student.id}

                                value={student.id}

                            >

                                {student.code} - {student.fullName}

                            </option>

                        ))

                    }

                </SelectInput>

                <SelectInput

                    label="Año escolar"

                    name="schoolYearId"

                    value={formData.schoolYearId}

                    onChange={handleChange}

                >

                    <option value="">

                        Seleccione un año escolar

                    </option>

                    {

                        schoolYears.map((year) => (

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

                    value={formData.gradeId}

                    onChange={handleChange}

                >

                    <option value="">

                        Seleccione un grado

                    </option>

                    {

                        filteredGrades.map((grade) => (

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

                    value={formData.sectionId}

                    onChange={handleChange}

                >

                    <option value="">

                        Seleccione una sección

                    </option>
                    

                    {
                        

                        filteredSections.map((section) => (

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

                    label="Estado"

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                >

                    <option value="Activo">

                        Activo

                    </option>

                    <option value="Inactivo">

                        Inactivo

                    </option>

                </SelectInput>

            </div>

        </div>

        <div className="flex justify-end gap-3">

            <Button

                type="button"

                variant="secondary"

                onClick={onCancel}

            >

                Cancelar

            </Button>

            <Button type="submit">

                {

                    editing

                        ? "Guardar cambios"

                        : "Guardar matrícula"

                }

            </Button>

        </div>

    </form>

);
 }