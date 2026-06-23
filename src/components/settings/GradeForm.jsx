import { useEffect, useState } from "react";

import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import toast from "react-hot-toast";

import { getSchoolYears } from "../../firebase/schoolYears";

import {
    addGrade,
    updateGrade
} from "../../firebase/grades";

export default function GradeForm({

    grade = null,

    onSaved,

    onCancel

}) {

    const editing = grade !== null;

    const [schoolYears, setSchoolYears] = useState([]);

    const [formData, setFormData] = useState({

        name: grade?.name ?? "",

        level: grade?.level ?? "Primaria",

        schoolYearId: grade?.schoolYearId ?? "",

        status: grade?.status ?? "Activo"

    });

    const gradesByLevel = {

        Primaria: [

            "1°",
            "2°",
            "3°",
            "4°",
            "5°",
            "6°"

        ],

        Secundaria: [

            "7°",
            "8°",
            "9°",
            "10°",
            "11°"

        ],

        Preescolar: [

            "Maternal",
            "Prekínder",
            "Kínder"

        ]

    };

    useEffect(() => {

        async function loadSchoolYears() {

            const data = await getSchoolYears();

            setSchoolYears(data);

        }

        loadSchoolYears();

    }, []);

    function handleChange(e) {

        const { name, value } = e.target;

        if (name === "level") {

            setFormData({

                ...formData,

                level: value,

                name: ""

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

                await updateGrade(

                    grade.id,

                    formData

                );

                toast.success("Grado actualizado.");

            }

            else {

                await addGrade(formData);

                toast.success("Grado registrado.");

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

                    Información del grado

                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                    <SelectInput

                        label="Nivel"

                        name="level"

                        value={formData.level}

                        onChange={handleChange}

                    >

                        <option value="Primaria">

                            Primaria

                        </option>

                        <option value="Secundaria">

                            Secundaria

                        </option>

                        <option value="Preescolar">

                            Preescolar

                        </option>

                    </SelectInput>

                    <SelectInput

                        label="Grado"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                    >

                        <option value="">

                            Seleccione un grado

                        </option>

                        {

                            gradesByLevel[formData.level]?.map((gradeName) => (

                                <option

                                    key={gradeName}

                                    value={gradeName}

                                >

                                    {gradeName}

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

                            : "Guardar grado"

                    }

                </Button>

            </div>

        </form>

    );

}