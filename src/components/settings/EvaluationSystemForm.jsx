import { useState } from "react";

import toast from "react-hot-toast";

import TextInput from "../ui/TextInput";
import TextAreaInput from "../ui/TextAreaInput";
import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import {
    addEvaluationSystems,
    updateEvaluationSystems
} from "../../firebase/evaluationSystems";

export default function EvaluationSystemForm({

    evaluationSystem = null,

    onSaved,

    onCancel

}) {

    const editing = evaluationSystem !== null;

    const [formData, setFormData] = useState({

        name: evaluationSystem?.name ?? "",

        description: evaluationSystem?.description ?? "",

        status: evaluationSystem?.status ?? "Activo"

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

        if (!formData.name.trim()) {

            toast.error("Ingrese el nombre del sistema.");

            return;

        }

        try {

            if (editing) {

                await updateEvaluationSystems(

                    evaluationSystem.id,

                    formData

                );

                toast.success("Sistema actualizado.");

            }

            else {

                await addEvaluationSystems(formData);

                toast.success("Sistema registrado.");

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

                    Información del sistema

                </h3>

                <div className="grid grid-cols-1 gap-4">

                    <TextInput

                        label="Nombre"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                        placeholder="Ejemplo: Matemáticas"

                    />

                    <TextAreaInput

                        label="Descripción"

                        name="description"

                        value={formData.description}

                        onChange={handleChange}

                        rows={3}

                        placeholder="Descripción del sistema de evaluación"

                    />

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

                            : "Guardar sistema"

                    }

                </Button>

            </div>

        </form>

    );

}