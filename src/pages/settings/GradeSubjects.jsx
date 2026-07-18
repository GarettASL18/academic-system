import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import toast from "react-hot-toast";

import PageHeader from "../../components/layout/PageHeader";

import Button from "../../components/ui/Button";
import ConfirmModal from "../../components/ui/ConfirmModal";

import SettingModal from "../../components/settings/SettingModal";

import GradeSubjectForm from "../../components/settings/GradeSubjectForm";
import GradeSubjectCard from "../../components/settings/GradeSubjectCard";

import {
    getGradeSubjectsByGrade,
    deleteGradeSubject
} from "../../firebase/gradeSubjects";

import {
    getGrades
} from "../../firebase/grades";

export default function GradeSubjects() {

    const navigate = useNavigate();

    const { gradeId } = useParams();

    const [grade, setGrade] = useState(null);

    const [subjects, setSubjects] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedSubject, setSelectedSubject] = useState(null);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const [subjectToDelete, setSubjectToDelete] = useState(null);

    const [loadingDelete, setLoadingDelete] = useState(false);

    useEffect(() => {

        loadGrade();

        loadSubjects();

    }, []);

    async function loadGrade() {

        try {

            const grades = await getGrades();

            const current = grades.find(

                item => item.id === gradeId

            );

            setGrade(current);

        }

        catch (error) {

            console.error(error);

        }

    }

    async function loadSubjects() {

        try {

            const data = await getGradeSubjectsByGrade(

                gradeId

            );

            setSubjects(data);

        }

        catch (error) {

            console.error(error);

            toast.error(

                "No se pudieron cargar las materias."

            );

        }

    }

    function handleNew() {

        setSelectedSubject(null);

        setOpenModal(true);

    }

    function handleEdit(subject) {

        setSelectedSubject(subject);

        setOpenModal(true);

    }

    function handleDelete(subject) {

        setSubjectToDelete(subject);

        setConfirmOpen(true);

    }

   function handleConfigure(subject) {

    navigate(

        `/dashboard/settings/grade-subjects/${subject.id}/evaluation`

    );

}

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedSubject(null);

    }

    async function handleSaved() {

        await loadSubjects();

        handleCloseModal();

    }

    async function confirmDelete() {

        if (!subjectToDelete) return;

        setLoadingDelete(true);

        try {

            await deleteGradeSubject(

                subjectToDelete.id

            );

            toast.success(

                "Materia eliminada."

            );

            await loadSubjects();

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

            setSubjectToDelete(null);

        }

    }

    return (
                <>

            <PageHeader

                title="Materias"

                description={`Administra las materias de ${grade?.name ?? ""}.`}

            />

            <div className="mb-6 flex items-center justify-between">

                <div>

                    <h2 className="text-2xl font-bold text-gray-800">

                        {grade?.name}

                    </h2>

                    <p className="text-gray-500">

                        Agrega y administra las materias de este grado.

                    </p>

                </div>

                <div className="flex gap-3">

                    <Button

                        variant="secondary"

                        onClick={() => navigate(-1)}

                    >

                        Volver

                    </Button>

                    <Button

                        onClick={handleNew}

                    >

                        + Nueva materia

                    </Button>

                </div>

            </div>

            {

                subjects.length === 0

                ?

                (

                    <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white py-20 text-center">

                        <h2 className="text-xl font-semibold text-gray-700">

                            No existen materias registradas

                        </h2>

                        <p className="mt-2 text-gray-500">

                            Presiona "Nueva materia" para comenzar.

                        </p>

                    </div>

                )

                :

                (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {

                            subjects.map((subject) => (

                                <GradeSubjectCard

                                    key={subject.id}

                                    subject={subject}

                                    onConfigure={handleConfigure}

                                    onEdit={handleEdit}

                                    onDelete={handleDelete}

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

                    selectedSubject

                        ? "Editar materia"

                        : "Nueva materia"

                }

            >

                <GradeSubjectForm

                    gradeId={gradeId}

                    gradeSubject={selectedSubject}

                    onSaved={handleSaved}

                    onCancel={handleCloseModal}

                />

            </SettingModal>

            <ConfirmModal

                isOpen={confirmOpen}

                title="Eliminar materia"

                message={`¿Deseas eliminar "${subjectToDelete?.name}"?`}

                confirmText="Eliminar"

                cancelText="Cancelar"

                loading={loadingDelete}

                onConfirm={confirmDelete}

                onCancel={() => {

                    setConfirmOpen(false);

                    setSubjectToDelete(null);

                }}

            />

        </>

    );

}