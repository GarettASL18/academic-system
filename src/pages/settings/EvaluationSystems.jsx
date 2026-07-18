import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import PageHeader from "../../components/layout/PageHeader";

import Button from "../../components/ui/Button";
import ConfirmModal from "../../components/ui/ConfirmModal";

import SettingModal from "../../components/settings/SettingModal";
import EvaluationSystemCard from "../../components/settings/EvaluationSystemCard";
import EvaluationSystemForm from "../../components/settings/EvaluationSystemForm";

import {
    getEvaluationSystems,
    deleteEvaluationSystems
} from "../../firebase/evaluationSystems";

export default function EvaluationSystems() {

    const navigate = useNavigate();

    const [systems, setSystems] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedSystem, setSelectedSystem] = useState(null);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const [systemToDelete, setSystemToDelete] = useState(null);

    const [loadingDelete, setLoadingDelete] = useState(false);

    useEffect(() => {

        loadSystems();

    }, []);

    async function loadSystems() {

        try {

            const data = await getEvaluationSystems();

            setSystems(data);

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar los sistemas.");

        }

    }

    function handleNew() {

        setSelectedSystem(null);

        setOpenModal(true);

    }

    function handleEdit(system) {

        setSelectedSystem(system);

        setOpenModal(true);

    }

    function handleDelete(system) {

        setSystemToDelete(system);

        setConfirmOpen(true);

    }

    function handleConfigure(system) {

        navigate(

            `/dashboard/settings/evaluation-systems/${system.id}`

        );

    }

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedSystem(null);

    }

    async function handleSaved() {

        await loadSystems();

        handleCloseModal();

    }

    async function confirmDelete() {

        if (!systemToDelete) return;

        setLoadingDelete(true);

        try {

            await deleteEvaluationSystems(systemToDelete.id);

            toast.success("Sistema eliminado.");

            await loadSystems();

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudo eliminar.");

        }

        finally {

            setLoadingDelete(false);

            setConfirmOpen(false);

            setSystemToDelete(null);

        }

    }

    return (

        <>

            <PageHeader

                title="Sistemas de Evaluación"

                description="Configura la forma de evaluación de cada materia."

            />

            <div className="mb-6 flex justify-end">

                <Button onClick={handleNew}>

                    + Nuevo sistema

                </Button>

            </div>

            {

                systems.length === 0 ?

                (

                    <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white py-20 text-center">

                        <h2 className="text-xl font-semibold text-gray-700">

                            No existen sistemas registrados.

                        </h2>

                        <p className="mt-2 text-gray-500">

                            Crea el primer sistema de evaluación.

                        </p>

                    </div>

                )

                :

                (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {

                            systems.map((system) => (

                                <EvaluationSystemCard

                                    key={system.id}

                                    system={system}

                                    onEdit={handleEdit}

                                    onDelete={handleDelete}

                                    onConfigure={handleConfigure}

                                />

                            ))

                        }

                    </div>

                )

            }

            <SettingModal

                isOpen={openModal}

                onClose={handleCloseModal}

                title={

                    selectedSystem

                        ? "Editar sistema"

                        : "Nuevo sistema"

                }

            >

                <EvaluationSystemForm

                    evaluationSystem={selectedSystem}

                    onSaved={handleSaved}

                    onCancel={handleCloseModal}

                />

            </SettingModal>

            <ConfirmModal

                isOpen={confirmOpen}

                title="Eliminar sistema"

                message={`¿Deseas eliminar "${systemToDelete?.name}"?`}

                confirmText="Eliminar"

                cancelText="Cancelar"

                loading={loadingDelete}

                onConfirm={confirmDelete}

                onCancel={() => {

                    setConfirmOpen(false);

                    setSystemToDelete(null);

                }}

            />

        </>

    );

}