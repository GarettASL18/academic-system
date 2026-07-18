import { useEffect, useState } from "react";

import TextInput from "../ui/TextInput";
import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";
import { getTeachers } from "../../firebase/teachers";
import {getEvaluationSystems} from "../../firebase/evaluationSystems";
import toast from "react-hot-toast";

import {
    addSubject,
    updateSubject
} from "../../firebase/subjects";

import {
    getGrades
} from "../../firebase/grades";

export default function SubjectForm({

    subject = null,

    onSaved,

    onCancel

}) {

    const editing = subject !== null;

    const [grades, setGrades] = useState([]);

    const [teachers, setTeachers] = useState([]);

    const [evaluationSystems, setEvaluationSystems] = useState([]);

    const [formData, setFormData] = useState({

    name: subject?.name ?? "",

    gradeId: subject?.gradeId ?? "",

    teacherId: subject?.teacherId ?? "",

    teacherName: subject?.teacherName ?? "",

    evaluationSystemId: subject?.evaluationSystemId ?? "",

    status: subject?.status ?? "Activo"

});

    useEffect(() => {

       async function loadData() {

    const gradesData = await getGrades();

    const teachersData = await getTeachers();

    const evaluationSystemsData = await getEvaluationSystems();

    setGrades(gradesData);

    setTeachers(teachersData);

    setEvaluationSystems(evaluationSystemsData);

}

loadData();

    }, []);

    function handleChange(e) {

    const { name, value } = e.target;

    if (name === "teacherId") {

        const teacher = teachers.find(t => t.id === value);

        setFormData({

            ...formData,

            teacherId: value,

            teacherName: teacher?.name ?? ""

        });

        return;

    }

    setFormData({

        ...formData,

        [name]: value

    });

}

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            if (editing) {

                await updateSubject(

                    subject.id,

                    formData

                );

                toast.success("Materia actualizada.");

            }

            else {

                await addSubject(formData);

                toast.success("Materia registrada.");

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

                    Información de la materia

                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                    <TextInput

                        label="Nombre de la materia"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                        placeholder="Ejemplo: Matemática"

                    />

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

                            grades.map((grade) => (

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

                    label="Profesor"

                    name="teacherId"

                    value={formData.teacherId}

                    onChange={handleChange}

                >

                    <option value="">

                        Seleccione un profesor

                    </option>

                    {

                        teachers.map((teacher) => (

                            <option

                                key={teacher.id}

                                value={teacher.id}

                            >

                                {teacher.name}

                            </option>

                        ))

                    }

                </SelectInput>
                <SelectInput

                    label="Sistema de evaluación"

                    name="evaluationSystemId"

                    value={formData.evaluationSystemId}

                    onChange={handleChange}

                >

                    <option value="">

                        Seleccione un sistema

                    </option>

                    {

                        evaluationSystems.map((system) => (

                            <option

                                key={system.id}

                                value={system.id}

                            >

                                {system.name}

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

                <Button

                    type="submit"

                >

                    {

                        editing

                            ? "Guardar cambios"

                            : "Guardar materia"

                    }

                </Button>

            </div>

        </form>

    );

}