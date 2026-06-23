import { useState } from "react";

import TextInput from "../ui/TextInput";
import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import toast from "react-hot-toast";

import {
    addSchoolYear,
    updateSchoolYear
} from "../../firebase/schoolYears";

export default function SchoolYearForm({

    schoolYear = null,

    onSaved,

    onCancel

}) {

    const editing = schoolYear !== null;

    const [formData, setFormData] = useState({

        name: schoolYear?.name ?? "",

        startDate: schoolYear?.startDate ?? "",

        endDate: schoolYear?.endDate ?? "",

        status: schoolYear?.status ?? "Planificado",

        semesters: schoolYear?.semesters ?? 2,

        partials: schoolYear?.partials ?? 4,

        gradingScale: schoolYear?.gradingScale ?? 100

    });

    function handleChange(e) {

        const { name, value } = e.target;

        setFormData({

            ...formData,

            [name]: value

        });

    }

    async function handleSubmit(e) {

    e.preventDefault();

    try {

        if (editing) {

            await updateSchoolYear(

                schoolYear.id,

                formData

            );

            toast.success("Año escolar actualizado.");

        }

        else {

            await addSchoolYear(formData);

            toast.success("Año escolar registrado.");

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

                    Información general

                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                    <TextInput
                        label="Nombre del año"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="2026"
                    />

                    <SelectInput
                        label="Estado"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >

                        <option value="Planificado">
                            Planificado
                        </option>

                        <option value="Activo">
                            Activo
                        </option>

                        <option value="Cerrado">
                            Cerrado
                        </option>

                    </SelectInput>

                    <TextInput
                        type="date"
                        label="Fecha de inicio"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                    />

                    <TextInput
                        type="date"
                        label="Fecha de finalización"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                    />

                </div>

            </div>

            <div>

                <h3 className="mb-4 text-lg font-semibold text-gray-800">

                    Configuración académica

                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                    <TextInput
                        type="number"
                        label="Semestres"
                        name="semesters"
                        value={formData.semesters}
                        onChange={handleChange}
                    />

                    <TextInput
                        type="number"
                        label="Parciales"
                        name="partials"
                        value={formData.partials}
                        onChange={handleChange}
                    />

                    <TextInput
                        type="number"
                        label="Escala de calificación"
                        name="gradingScale"
                        value={formData.gradingScale}
                        onChange={handleChange}
                    />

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

                            : "Guardar año"

                    }

                </Button>

            </div>

        </form>

    );

}