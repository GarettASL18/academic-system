import { useEffect, useState } from "react";

import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import toast from "react-hot-toast";

import {
    addSection,
    updateSection
} from "../../firebase/sections";

import {
    getGrades
} from "../../firebase/grades";

export default function SectionForm({

    section = null,

    onSaved,

    onCancel

}) {

    const editing = section !== null;

    const [grades, setGrades] = useState([]);

    const [formData, setFormData] = useState({

        name: section?.name ?? "",

        gradeId: section?.gradeId ?? "",

        status: section?.status ?? "Activo"

    });

    useEffect(() => {

        async function loadGrades() {

            const data = await getGrades();

            setGrades(data);

        }

        loadGrades();

    }, []);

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

                await updateSection(

                    section.id,

                    formData

                );

                toast.success("Sección actualizada.");

            }

            else {

                await addSection(formData);

                toast.success("Sección registrada.");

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

                    Información de la sección

                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                    <SelectInput

                        label="Sección"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                    >

                        <option value="">

                            Seleccione

                        </option>

                        <option>A</option>
                        <option>B</option>
                        <option>C</option>
                        <option>D</option>
                        <option>E</option>
                        <option>F</option>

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

                            grades.map((grade)=>(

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

                        label="Estado"

                        name="status"

                        value={formData.status}

                        onChange={handleChange}

                    >

                        <option>

                            Activo

                        </option>

                        <option>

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

                            : "Guardar sección"

                    }

                </Button>

            </div>

        </form>

    );

}