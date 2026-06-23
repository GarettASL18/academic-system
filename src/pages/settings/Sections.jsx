import { useEffect, useState } from "react";

import SettingHeader from "../../components/settings/SettingHeader";
import SettingToolbar from "../../components/settings/SettingToolbar";
import SettingCard from "../../components/settings/SettingCard";
import SettingModal from "../../components/settings/SettingModal";
import SettingEmpty from "../../components/settings/SettingEmpty";

import SectionForm from "../../components/settings/SectionForm";
import ConfirmModal from "../../components/ui/ConfirmModal";

import {
    getSections,
    deleteSection
} from "../../firebase/sections";

import {
    getGrades
} from "../../firebase/grades";

import toast from "react-hot-toast";

export default function Sections() {

    const [search, setSearch] = useState("");

    const [sections, setSections] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedSection, setSelectedSection] = useState(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    const [sectionToDelete, setSectionToDelete] = useState(null);

    const [deleting, setDeleting] = useState(false);

    async function loadSections() {

        try {

            const sectionsData = await getSections();

            const gradesData = await getGrades();

            const gradesMap = {};

            gradesData.forEach((grade) => {

                gradesMap[grade.id] = grade;

            });

            const sectionsWithGrade = sectionsData.map((section) => ({

                ...section,

                gradeName:
                    gradesMap[section.gradeId]?.name ?? "Sin grado",

                level:
                    gradesMap[section.gradeId]?.level ?? "Sin nivel"

            }));

            setSections(sectionsWithGrade);

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar las secciones.");

        }

    }

    useEffect(() => {

        loadSections();

    }, []);

    const filteredSections = sections.filter((section) =>

        section.name
            ?.toLowerCase()
            .includes(search.toLowerCase())

    );

    function handleNew() {

        setSelectedSection(null);

        setOpenModal(true);

    }

    function handleEdit(section) {

        setSelectedSection(section);

        setOpenModal(true);

    }

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedSection(null);

    }

    function handleDelete(section) {

        setSectionToDelete(section);

        setDeleteModalOpen(true);

    }

    async function confirmDelete() {

        if (!sectionToDelete) return;

        setDeleting(true);

        try {

            await deleteSection(sectionToDelete.id);

            toast.success("Sección eliminada.");

            await loadSections();

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudo eliminar.");

        }

        finally {

            setDeleting(false);

            setDeleteModalOpen(false);

            setSectionToDelete(null);

        }

    }

    return (

        <>

            <SettingHeader

                title="Secciones"

                description="Administra las secciones del colegio."

            />

            <SettingToolbar

                search={search}

                setSearch={setSearch}

                onNew={handleNew}

                buttonText="Nueva sección"

            />

            {

                filteredSections.length === 0 ? (

                    <SettingEmpty

                        title="No existen secciones."

                        description="Presiona el botón 'Nueva sección' para comenzar."

                    />

                ) : (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {

                            filteredSections.map((section) => (

                                <SettingCard

                                    key={section.id}

                                    title={`Sección ${section.name}`}

                                    status={section.status}

                                    statusColor={

                                        section.status === "Activo"

                                            ? "green"

                                            : "gray"

                                    }

                                    info={[

                                        {

                                            label: "Grado",

                                            value: section.gradeName

                                        },

                                        {

                                            label: "Nivel",

                                            value: section.level

                                        }

                                    ]}

                                    onEdit={() => handleEdit(section)}

                                    onDelete={() => handleDelete(section)}

                                />

                            ))

                        }

                    </div>

                )

            }            <SettingModal

                isOpen={openModal}

                onClose={handleCloseModal}

                title={

                    selectedSection

                        ? "Editar sección"

                        : "Nueva sección"

                }

            >

                <SectionForm

                    section={selectedSection}

                    onCancel={handleCloseModal}

                    onSaved={async () => {

                        await loadSections();

                        handleCloseModal();

                    }}

                />

            </SettingModal>

            <ConfirmModal

                isOpen={deleteModalOpen}

                title="Eliminar sección"

                message={`¿Deseas eliminar la sección ${sectionToDelete?.name}? Esta acción no se puede deshacer.`}

                confirmText="Eliminar"

                cancelText="Cancelar"

                loading={deleting}

                onConfirm={confirmDelete}

                onCancel={() => {

                    setDeleteModalOpen(false);

                    setSectionToDelete(null);

                }}

            />

        </>

    );

}