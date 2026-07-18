import { useEffect, useState } from "react";
import { getEvaluationSystems } from "../../firebase/evaluationSystems";
import toast from "react-hot-toast";

import TextInput from "../ui/TextInput";
import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import {
    addGradeSubject,
    updateGradeSubject
} from "../../firebase/gradeSubjects";

import {
    getTeachers
} from "../../firebase/teachers";

export default function GradeSubjectForm({

    gradeId,

    gradeSubject = null,

    onSaved,

    onCancel

}) {

    const editing = gradeSubject !== null;

    const [evaluationSystems, setEvaluationSystems] = useState([]);

    const [teachers, setTeachers] = useState([]);

   const [formData, setFormData] = useState({

    name: gradeSubject?.name ?? "",

    teacherId: gradeSubject?.teacherId ?? "",

    teacherName: gradeSubject?.teacherName ?? "",

    evaluationSystemId:
        gradeSubject?.evaluationSystemId ?? "",

    status: gradeSubject?.status ?? "Activo"

});
    useEffect(() => {

        loadData();

    }, []);

    async function loadData() {

    try {

        const teachersData = await getTeachers();

        setTeachers(teachersData);

        const systemsData = await getEvaluationSystems();

        setEvaluationSystems(systemsData);

    }

    catch (error) {

        console.error(error);

    }

}

    function handleChange(e) {

        const { name, value } = e.target;

        if (name === "teacherId") {

            const teacher = teachers.find(

                item => item.id === value

            );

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

        if (!formData.name.trim()) {

            toast.error("Ingrese el nombre de la materia.");

            return;

        }

        const data = {

            ...formData,

            gradeId

        };

        try {

            if (editing) {

                await updateGradeSubject(

                    gradeSubject.id,

                    data

                );

                toast.success("Materia actualizada.");

            }

            else {

                await addGradeSubject(data);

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

                <h3 className="mb-4 text-lg font-semibold">

                    Información de la materia

                </h3>

                <div className="grid grid-cols-1 gap-4">

                    <TextInput

                        label="Nombre"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                        placeholder="Ejemplo: Matemáticas"

                    />

                <SelectInput
                    label="Docente"
                    name="teacherId"
                    value={formData.teacherId}
                    onChange={handleChange}
                >
                    <option value="">
                        Sin asignar
                    </option>

                    {teachers.map((teacher) => (
                        <option
                            key={teacher.id}
                            value={teacher.id}
                        >
                            {teacher.name}
                        </option>
                    ))}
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

                    {evaluationSystems.map((system) => (
                        <option
                            key={system.id}
                            value={system.id}
                        >
                            {system.name}
                        </option>
                    ))}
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

                            : "Guardar materia"

                    }

                </Button>

            </div>

        </form>

    );

}