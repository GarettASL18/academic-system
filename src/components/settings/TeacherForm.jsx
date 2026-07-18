import { useState } from "react";

import toast from "react-hot-toast";

import TextInput from "../ui/TextInput";
import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import {
    addTeacher,
    updateTeacher
} from "../../firebase/teachers";

export default function TeacherForm({

    teacher = null,

    onSaved,

    onCancel

}) {

    const editing = teacher !== null;

    const [formData, setFormData] = useState({

        name: teacher?.name ?? "",

        email: teacher?.email ?? "",

        phone: teacher?.phone ?? "",

        specialty: teacher?.specialty ?? "",

        status: teacher?.status ?? "Activo"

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

            toast.error("Ingrese el nombre del docente.");

            return;

        }

        try {

            if (editing) {

                await updateTeacher(

                    teacher.id,

                    formData

                );

                toast.success(

                    "Docente actualizado."

                );

            }

            else {

                await addTeacher(

                    formData

                );

                toast.success(

                    "Docente registrado."

                );

            }

            onSaved?.();

        }

        catch (error) {

            console.error(error);

            toast.error(

                "Ocurrió un error."

            );

        }

    }

    return (

        <form

            onSubmit={handleSubmit}

            className="space-y-8"

        >

            <div>

                <h3 className="mb-4 text-lg font-semibold">

                    Información del docente

                </h3>

                <div className="grid grid-cols-1 gap-4">

                                        <TextInput

                        label="Nombre completo"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                        placeholder="Ejemplo: Juan Pérez"

                    />

                    <TextInput

                        label="Correo electrónico"

                        name="email"

                        type="email"

                        value={formData.email}

                        onChange={handleChange}

                        placeholder="correo@ejemplo.com"

                    />

                    <TextInput

                        label="Teléfono"

                        name="phone"

                        value={formData.phone}

                        onChange={handleChange}

                        placeholder="8888-8888"

                    />

                    <TextInput

                        label="Especialidad"

                        name="specialty"

                        value={formData.specialty}

                        onChange={handleChange}

                        placeholder="Ejemplo: Matemáticas"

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

                            : "Guardar docente"

                    }

                </Button>

            </div>

        </form>

    );

}
                