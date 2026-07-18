import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import TextInput from "../ui/TextInput";
import SelectInput from "../ui/SelectInput";
import Button from "../ui/Button";

import {
    addEvaluationActivity,
    updateEvaluationActivity,
    getActivitiesBySystem
} from "../../firebase/evaluationActivities";

export default function EvaluationActivityForm({

    evaluationSystemId,

    activity = null,

    onSaved,

    onCancel

}) {

    const editing = activity !== null;

    const [activities, setActivities] = useState([]);

    const [formData, setFormData] = useState({

        period: activity?.period ?? 1,

        name: activity?.name ?? "",

        points: activity?.points ?? "",

        status: activity?.status ?? "Activo"

    });

    useEffect(() => {

        async function loadActivities() {

            const data = await getActivitiesBySystem(
                evaluationSystemId
            );

            setActivities(data);

        }

        if (evaluationSystemId) {

            loadActivities();

        }

    }, [evaluationSystemId]);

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

            toast.error("Ingrese el nombre de la actividad.");

            return;

        }

        if (!formData.points || Number(formData.points) <= 0) {

            toast.error("Ingrese un puntaje válido.");

            return;

        }

        const samePeriod = activities.filter(

            (item) =>

                Number(item.period) === Number(formData.period)

        );

        const duplicated = samePeriod.find(

            (item) =>

                item.name.toLowerCase() ===

                formData.name.toLowerCase()

                &&

                item.id !== activity?.id

        );

        if (duplicated) {

            toast.error(

                "Ya existe una actividad con ese nombre."

            );

            return;

        }

        let total = samePeriod.reduce(

            (sum, item) =>

                sum + Number(item.points),

            0

        );

        if (editing) {

            total -= Number(activity.points);

        }

        total += Number(formData.points);

        if (total > 100) {

            toast.error(

                "Los puntos del parcial no pueden superar 100."

            );

            return;

        }

        const order = editing

            ? activity.order

            : samePeriod.length + 1;
                    const data = {

            ...formData,

            evaluationSystemId,

            period: Number(formData.period),

            points: Number(formData.points),

            order

        };

        try {

            if (editing) {

                await updateEvaluationActivity(

                    activity.id,

                    data

                );

                toast.success(

                    "Actividad actualizada."

                );

            }

            else {

                await addEvaluationActivity(data);

                toast.success(

                    "Actividad registrada."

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

    const currentTotal = activities

        .filter(

            (item) =>

                Number(item.period) === Number(formData.period)

                &&

                item.id !== activity?.id

        )

        .reduce(

            (sum, item) =>

                sum + Number(item.points),

            0

        )

        + Number(formData.points || 0);

    return (

        <form

            onSubmit={handleSubmit}

            className="space-y-8"

        >

            <div>

                <h3 className="mb-4 text-lg font-semibold">

                    Información de la actividad

                </h3>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                    <SelectInput

                        label="Período"

                        name="period"

                        value={formData.period}

                        onChange={handleChange}

                    >

                        <option value={1}>I Parcial</option>

                        <option value={2}>II Parcial</option>

                        <option value={3}>III Parcial</option>

                        <option value={4}>IV Parcial</option>

                    </SelectInput>

                    <TextInput

                        label="Nombre"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                        placeholder="Ejemplo: Trabajo 1"

                    />

                    <TextInput

                        label="Puntos"

                        name="points"

                        value={formData.points}

                        onChange={handleChange}

                        placeholder="10"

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

                <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">

                    <div className="flex items-center justify-between">

                        <span className="font-medium text-gray-700">

                            Total del parcial

                        </span>

                        <span

                            className={`font-bold text-lg ${

                                currentTotal > 100

                                    ? "text-red-600"

                                    : "text-green-600"

                            }`}

                        >

                            {currentTotal} / 100 puntos

                        </span>

                    </div>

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

                            : "Guardar actividad"

                    }

                </Button>

            </div>

        </form>

    );

}