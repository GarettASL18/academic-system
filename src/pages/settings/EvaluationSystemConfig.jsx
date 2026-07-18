import { useEffect, useMemo, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import toast from "react-hot-toast";

import PageHeader from "../../components/layout/PageHeader";

import Button from "../../components/ui/Button";
import ConfirmModal from "../../components/ui/ConfirmModal";

import PeriodTabs from "../../components/settings/PeriodTabs";
import EvaluationActivityTable from "../../components/settings/EvaluationActivityTable";
import EvaluationActivityForm from "../../components/settings/EvaluationActivityForm";

import SettingModal from "../../components/settings/SettingModal";

import {
    getEvaluationSystems
} from "../../firebase/evaluationSystems";

import {
    getActivitiesBySystem,
    deleteEvaluationActivity
} from "../../firebase/evaluationActivities";

export default function EvaluationSystemConfig() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [evaluationSystems, setEvaluationSystems] = useState(null);

    const [activities, setActivities] = useState([]);

    const [selectedPeriod, setSelectedPeriod] = useState(1);

    const [openModal, setOpenModal] = useState(false);

    const [selectedActivity, setSelectedActivity] = useState(null);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const [activityToDelete, setActivityToDelete] = useState(null);

    const [loadingDelete, setLoadingDelete] = useState(false);

    useEffect(() => {

        loadSystem();

        loadActivities();

    }, []);

    async function loadSystem() {

        try {

            const systems = await getEvaluationSystems();

            const current = systems.find(

                item => item.id === id

            );

            setEvaluationSystems(current);

        }

        catch (error) {

            console.error(error);

        }

    }

    async function loadActivities() {

        try {

            const data = await getActivitiesBySystem(id);

            setActivities(data);

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar las actividades.");

        }

    }

    const filteredActivities = useMemo(() => {

        return activities.filter(

            activity =>

                Number(activity.period) === Number(selectedPeriod)

        );

    }, [activities, selectedPeriod]);

    const totalPoints = filteredActivities.reduce(

        (sum, activity) =>

            sum + Number(activity.points),

        0

    );

    const remainingPoints = 100 - totalPoints;

    const progress = Math.min(

        (totalPoints / 100) * 100,

        100

    );

    function handleNew() {

        setSelectedActivity(null);

        setOpenModal(true);

    }

    function handleEdit(activity) {

        setSelectedActivity(activity);

        setOpenModal(true);

    }

    function handleDelete(activity) {

        setActivityToDelete(activity);

        setConfirmOpen(true);

    }

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedActivity(null);

    }

    async function handleSaved() {

        await loadActivities();

        handleCloseModal();

    }

    async function confirmDelete() {

        if (!activityToDelete) return;

        setLoadingDelete(true);

        try {

            await deleteEvaluationActivity(

                activityToDelete.id

            );

            toast.success(

                "Actividad eliminada."

            );

            await loadActivities();

        }

        catch (error) {

            console.error(error);

            toast.error(

                "No se pudo eliminar."

            );

        }

        finally {

            setLoadingDelete(false);

            setConfirmOpen(false);

            setActivityToDelete(null);

        }

    }
        return (

        <>

            <PageHeader

                title="Configurar Sistema de Evaluación"

                description={

                    evaluationSystems?.description ||

                    "Administra las actividades de evaluación."

                }

            />

            <div className="mb-6 flex items-center justify-between">

                <div>

                    <h2 className="text-2xl font-bold text-gray-800">

                        {evaluationSystems?.name}

                    </h2>

                    <p className="text-gray-500">

                        Configuración de actividades por parcial.

                    </p>

                </div>

                <Button

                    variant="secondary"

                    onClick={() => navigate(-1)}

                >

                    Volver

                </Button>

            </div>

            <PeriodTabs

                selectedPeriod={selectedPeriod}

                onChange={setSelectedPeriod}

            />

            <div className="mb-6 flex justify-end">

                <Button

                    onClick={handleNew}

                >

                    + Nueva actividad

                </Button>

            </div>

            <EvaluationActivityTable

                activities={filteredActivities}

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <div className="mb-2 flex items-center justify-between">

                    <span className="font-semibold text-gray-700">

                        Puntos utilizados

                    </span>

                    <span

                        className={`font-bold ${

                            totalPoints === 100

                                ? "text-green-600"

                                : totalPoints > 100

                                ? "text-red-600"

                                : "text-blue-700"

                        }`}

                    >

                        {totalPoints} / 100

                    </span>

                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-200">

                    <div

                        className={`h-full transition-all duration-300 ${

                            totalPoints === 100

                                ? "bg-green-600"

                                : totalPoints > 100

                                ? "bg-red-600"

                                : "bg-blue-600"

                        }`}

                        style={{

                            width: `${progress}%`

                        }}

                    />

                </div>

                <div className="mt-4 text-sm">

                    {

                        totalPoints === 100

                        ?

                        (

                            <p className="font-medium text-green-600">

                                ✔ El parcial está completo.

                            </p>

                        )

                        :

                        totalPoints > 100

                        ?

                        (

                            <p className="font-medium text-red-600">

                                ⚠ Se superó el límite de 100 puntos.

                            </p>

                        )

                        :

                        (

                            <p className="font-medium text-blue-700">

                                Faltan {remainingPoints} puntos para completar el parcial.

                            </p>

                        )

                    }

                </div>

            </div>

            <SettingModal

                isOpen={openModal}

                onClose={handleCloseModal}

                title={

                    selectedActivity

                        ? "Editar actividad"

                        : "Nueva actividad"

                }

            >

                <EvaluationActivityForm

                    evaluationSystemId={id}

                    activity={selectedActivity}

                    onCancel={handleCloseModal}

                    onSaved={handleSaved}

                />

            </SettingModal>

            <ConfirmModal

                isOpen={confirmOpen}

                title="Eliminar actividad"

                message={`¿Deseas eliminar "${activityToDelete?.name}"?`}

                confirmText="Eliminar"

                cancelText="Cancelar"

                loading={loadingDelete}

                onConfirm={confirmDelete}

                onCancel={() => {

                    setConfirmOpen(false);

                    setActivityToDelete(null);

                }}

            />

        </>

    );

}