import { useEffect, useState } from "react";

import SettingHeader from "../../components/settings/SettingHeader";
import SettingToolbar from "../../components/settings/SettingToolbar";
import SettingCard from "../../components/settings/SettingCard";
import SettingModal from "../../components/settings/SettingModal";
import SettingEmpty from "../../components/settings/SettingEmpty";

import SubjectForm from "../../components/settings/SubjectForm";
import ConfirmModal from "../../components/ui/ConfirmModal";

import {
    getSubjects,
    deleteSubject
} from "../../firebase/subjects";

import {
    getGrades
} from "../../firebase/grades";

import toast from "react-hot-toast";

export default function Subjects() {

    const [search, setSearch] = useState("");

    const [subjects, setSubjects] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedSubject, setSelectedSubject] = useState(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    const [subjectToDelete, setSubjectToDelete] = useState(null);

    const [deleting, setDeleting] = useState(false);

    async function loadSubjects() {

        try {

            const subjectsData = await getSubjects();

            const gradesData = await getGrades();

            const gradesMap = {};

            gradesData.forEach((grade) => {

                gradesMap[grade.id] = grade;

            });

            const subjectsWithGrade = subjectsData.map((subject) => ({

                ...subject,

                gradeName:
                    gradesMap[subject.gradeId]?.name ?? "Sin grado",

                level:
                    gradesMap[subject.gradeId]?.level ?? "Sin nivel"

            }));

            setSubjects(subjectsWithGrade);

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar las materias.");

        }

    }

    useEffect(() => {

        loadSubjects();

    }, []);

    const filteredSubjects = subjects.filter((subject) =>

        subject.name
            ?.toLowerCase()
            .includes(search.toLowerCase())

    );

    function handleNew() {

        setSelectedSubject(null);

        setOpenModal(true);

    }

    function handleEdit(subject) {

        setSelectedSubject(subject);

        setOpenModal(true);

    }

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedSubject(null);

    }

    function handleDelete(subject) {

        setSubjectToDelete(subject);

        setDeleteModalOpen(true);

    }

    async function confirmDelete() {

        if (!subjectToDelete) return;

        setDeleting(true);

        try {

            await deleteSubject(subjectToDelete.id);

            toast.success("Materia eliminada.");

            await loadSubjects();

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudo eliminar.");

        }

        finally {

            setDeleting(false);

            setDeleteModalOpen(false);

            setSubjectToDelete(null);

        }

    }

    return (

        <>

            <SettingHeader

                title="Materias"

                description="Administra las materias impartidas en el colegio."

            />

            <SettingToolbar

                search={search}

                setSearch={setSearch}

                onNew={handleNew}

                buttonText="Nueva materia"

            />

            {

                filteredSubjects.length === 0 ? (

                    <SettingEmpty

                        title="No existen materias."

                        description="Presiona el botón 'Nueva materia' para comenzar."

                    />

                ) : (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {

                            filteredSubjects.map((subject) => (

                                <SettingCard

                                    key={subject.id}

                                    title={subject.name}

                                    status={subject.status}

                                    statusColor={

                                        subject.status === "Activo"

                                            ? "green"

                                            : "gray"

                                    }

                                    info={[

                                        {

                                            label: "Grado",

                                            value: subject.gradeName

                                        },

                                        {

                                            label: "Nivel",

                                            value: subject.level

                                        }

                                    ]}

                                    onEdit={() => handleEdit(subject)}

                                    onDelete={() => handleDelete(subject)}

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

                <SubjectForm

                    subject={selectedSubject}

                    onCancel={handleCloseModal}

                    onSaved={async () => {

                        await loadSubjects();

                        handleCloseModal();

                    }}

                />

            </SettingModal>

            <ConfirmModal

                isOpen={deleteModalOpen}

                title="Eliminar materia"

                message={`¿Deseas eliminar la materia ${subjectToDelete?.name}? Esta acción no se puede deshacer.`}

                confirmText="Eliminar"

                cancelText="Cancelar"

                loading={deleting}

                onConfirm={confirmDelete}

                onCancel={() => {

                    setDeleteModalOpen(false);

                    setSubjectToDelete(null);

                }}

            />

        </>

    );

}