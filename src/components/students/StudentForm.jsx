import { useEffect, useState } from "react";

import TextInput from "../ui/TextInput";
import SelectInput from "../ui/SelectInput";
import TextArea from "../ui/TextArea";
import Switch from "../ui/Switch";
import Button from "../ui/Button";

import {
  addStudent,
  updateStudent,
} from "../../firebase/students";

import toast from "react-hot-toast";

export default function StudentForm({
  student = null,
  onStudentSaved,
}) {

  const emptyForm = {
    firstName: "",
    lastName: "",
    gender: "",
    birthDate: "",
    guardian: "",
    phone: "",
    address: "",
    hasObservations: false,
    observations: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  const editing = student !== null;

  useEffect(() => {

    if (editing) {

      setFormData({
        ...emptyForm,
        ...student,
      });

    } else {

      setFormData(emptyForm);

    }

  }, [student]);

  function handleChange(e) {

    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

  }

  async function handleSubmit(e) {

    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.gender ||
      !formData.birthDate ||
      !formData.guardian ||
      !formData.phone
    ) {

      toast.error("Completa todos los campos obligatorios.");

      return;

    }

    const studentData = {

      ...formData,

      fullName: `${formData.firstName} ${formData.lastName}`,

      status: "Activo",

    };

    try {

      if (editing) {

        await updateStudent(student.id, studentData);

        toast.success("Estudiante actualizado correctamente.");

      } else {

        await addStudent(studentData);

        toast.success("Estudiante registrado correctamente.");

      }

      onStudentSaved?.();

    } catch (error) {

      console.error(error);

      toast.error("Ocurrió un error al guardar.");

    }

  }

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >

      <div>

        <h3 className="mb-4 text-lg font-semibold">
          Información Personal
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <TextInput
            label="Nombres"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />

          <TextInput
            label="Apellidos"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />

          <SelectInput
            label="Sexo"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >

            <option value="">
              Seleccionar
            </option>

            <option value="Masculino">
              Masculino
            </option>

            <option value="Femenino">
              Femenino
            </option>

          </SelectInput>

          <TextInput
            type="date"
            label="Fecha de nacimiento"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleChange}
          />

        </div>

      </div>

      <div>

        <h3 className="mb-4 text-lg font-semibold">
          Responsable
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <TextInput
            label="Nombre del tutor"
            name="guardian"
            value={formData.guardian}
            onChange={handleChange}
          />

          <TextInput
            label="Teléfono"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />

        </div>

      </div>

      <div>

        <TextArea
          label="Dirección"
          name="address"
          value={formData.address}
          onChange={handleChange}
        />

      </div>

      <div>

        <Switch
          label="El estudiante tiene observaciones"
          name="hasObservations"
          checked={formData.hasObservations}
          onChange={handleChange}
        />

        {

          formData.hasObservations && (

            <div className="mt-4">

              <TextArea
                label="Observaciones"
                name="observations"
                value={formData.observations}
                onChange={handleChange}
              />

            </div>

          )

        }

      </div>

      <div className="flex justify-end gap-3">

        <Button
          type="button"
          variant="secondary"
        >

          Cancelar

        </Button>

        <Button
          type="submit"
        >

          {

            editing

              ? "Guardar cambios"

              : "Guardar estudiante"

          }

        </Button>

      </div>

    </form>

  );

}