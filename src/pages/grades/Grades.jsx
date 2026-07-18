import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import SettingHeader from "../../components/settings/SettingHeader";
import SettingToolbar from "../../components/settings/SettingToolbar";
import SettingCard from "../../components/settings/SettingCard";
import SettingModal from "../../components/settings/SettingModal";
import SettingEmpty from "../../components/settings/SettingEmpty";

import GradeForm from "../../components/settings/GradeForm";
import ConfirmModal from "../../components/ui/ConfirmModal";

import {
    getGrades,
    deleteGrade
} from "../../firebase/grades";

import {
    getSchoolYears
} from "../../firebase/schoolYears";

import toast from "react-hot-toast";

export default function Grades() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const [grades, setGrades] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedGrade, setSelectedGrade] = useState(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    const [gradeToDelete, setGradeToDelete] = useState(null);

    const [deleting, setDeleting] = useState(false);

    useEffect(() => {

        loadGrades();

    }, []);

    async function loadGrades() {

        try {

            const gradesData = await getGrades();

            const schoolYearsData = await getSchoolYears();

            const schoolYearsMap = {};

            schoolYearsData.forEach((year) => {

                schoolYearsMap[year.id] = year.name;

            });

            const gradesWithSchoolYear = gradesData.map((grade) => ({

                ...grade,

                schoolYearName:

                    schoolYearsMap[grade.schoolYearId] ??

                    "Sin año escolar"

            }));

            setGrades(gradesWithSchoolYear);

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar los grados.");

        }

    }

    const filteredGrades = grades.filter((grade) =>

        grade.name

            ?.toLowerCase()

            .includes(search.toLowerCase())

    );

    function handleNew() {

        setSelectedGrade(null);

        setOpenModal(true);

    }

    function handleEdit(grade) {

        setSelectedGrade(grade);

        setOpenModal(true);

    }

    function handleDelete(grade) {

        setGradeToDelete(grade);

        setDeleteModalOpen(true);

    }

    function handleSubjects(grade) {

        navigate(

            `/dashboard/settings/grades/${grade.id}/subjects`

        );

    }

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedGrade(null);

    }

    async function handleSaved() {

        await loadGrades();

        handleCloseModal();

    }

    async function confirmDelete() {

        if (!gradeToDelete) return;

        setDeleting(true);

        try {

            await deleteGrade(gradeToDelete.id);

            toast.success("Grado eliminado.");

            await loadGrades();

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudo eliminar.");

        }

        finally {

            setDeleting(false);

            setDeleteModalOpen(false);

            setGradeToDelete(null);

        }

    }

    return (
                <>

            <SettingHeader

                title="Grados"

                description="Administra los grados académicos."

            />

            <SettingToolbar

                search={search}

                setSearch={setSearch}

                onNew={handleNew}

                buttonText="Nuevo grado"

            />

            {

                filteredGrades.length === 0 ? (

                    <SettingEmpty

                        title="No existen grados."

                        description="Presiona el botón 'Nuevo grado' para comenzar."

                    />

                ) : (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {

                            filteredGrades.map((grade) => (

                                <SettingCard

                                    key={grade.id}

                                    title={grade.name}

                                    status={grade.status}

                                    statusColor={

                                        grade.status === "Activo"

                                            ? "green"

                                            : "gray"

                                    }

                                    info={[

                                        {

                                            label: "Nivel",

                                            value: grade.level

                                        },

                                        {

                                            label: "Año Escolar",

                                            value: grade.schoolYearName

                                        }

                                    ]}

                                    extraActionLabel="📚 Materias"

                                    onExtraAction={() =>

                                        handleSubjects(grade)

                                    }

                                    onEdit={() =>

                                        handleEdit(grade)

                                    }

                                    onDelete={() =>

                                        handleDelete(grade)

                                    }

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

                    selectedGrade

                        ? "Editar grado"

                        : "Nuevo grado"

                }

            >

                <GradeForm

                    grade={selectedGrade}

                    onCancel={handleCloseModal}

                    onSaved={handleSaved}

                />

            </SettingModal>

            <ConfirmModal

                isOpen={deleteModalOpen}

                title="Eliminar grado"

                message={`¿Deseas eliminar el grado ${gradeToDelete?.name}? Esta acción no se puede deshacer.`}

                confirmText="Eliminar"

                cancelText="Cancelar"

                loading={deleting}

                onConfirm={confirmDelete}

                onCancel={() => {

                    setDeleteModalOpen(false);

                    setGradeToDelete(null);

                }}

            />

        </>

    );

}