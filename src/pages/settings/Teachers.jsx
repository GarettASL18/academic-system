import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import SettingHeader from "../../components/settings/SettingHeader";
import SettingToolbar from "../../components/settings/SettingToolbar";
import SettingCard from "../../components/settings/SettingCard";
import SettingModal from "../../components/settings/SettingModal";
import SettingEmpty from "../../components/settings/SettingEmpty";

import ConfirmModal from "../../components/ui/ConfirmModal";

import TeacherForm from "../../components/settings/TeacherForm";

import {
    getTeachers,
    deleteTeacher
} from "../../firebase/teachers";

export default function Teachers() {

    const [search, setSearch] = useState("");

    const [teachers, setTeachers] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedTeacher, setSelectedTeacher] = useState(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    const [teacherToDelete, setTeacherToDelete] = useState(null);

    const [deleting, setDeleting] = useState(false);

    useEffect(() => {

        loadTeachers();

    }, []);

    async function loadTeachers() {

        try {

            const data = await getTeachers();

            setTeachers(data);

        }

        catch (error) {

            console.error(error);

            toast.error(

                "No se pudieron cargar los docentes."

            );

        }

    }

    const filteredTeachers = teachers.filter(

        teacher =>

            teacher.name

                ?.toLowerCase()

                .includes(

                    search.toLowerCase()

                )

    );

    function handleNew() {

        setSelectedTeacher(null);

        setOpenModal(true);

    }

    function handleEdit(teacher) {

        setSelectedTeacher(teacher);

        setOpenModal(true);

    }

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedTeacher(null);

    }

    function handleDelete(teacher) {

        setTeacherToDelete(teacher);

        setDeleteModalOpen(true);

    }

    async function confirmDelete() {

        if (!teacherToDelete) return;

        setDeleting(true);

        try {

            await deleteTeacher(

                teacherToDelete.id

            );

            toast.success(

                "Docente eliminado."

            );

            await loadTeachers();

        }

        catch (error) {

            console.error(error);

            toast.error(

                "No se pudo eliminar."

            );

        }

        finally {

            setDeleting(false);

            setDeleteModalOpen(false);

            setTeacherToDelete(null);

        }

    }

    return (
                <>

            <SettingHeader

                title="Docentes"

                description="Administra los docentes del centro educativo."

            />

            <SettingToolbar

                search={search}

                setSearch={setSearch}

                onNew={handleNew}

                buttonText="Nuevo docente"

            />

            {

                filteredTeachers.length === 0

                ?

                (

                    <SettingEmpty

                        title="No existen docentes."

                        description="Presiona el botón 'Nuevo docente' para comenzar."

                    />

                )

                :

                (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {

                            filteredTeachers.map((teacher) => (

                                <SettingCard

                                    key={teacher.id}

                                    title={teacher.name}

                                    status={teacher.status}

                                    statusColor={

                                        teacher.status === "Activo"

                                            ? "green"

                                            : "gray"

                                    }

                                    info={[

                                        {

                                            label: "Correo",

                                            value:

                                                teacher.email ||

                                                "No registrado"

                                        },

                                        {

                                            label: "Teléfono",

                                            value:

                                                teacher.phone ||

                                                "No registrado"

                                        },

                                        {

                                            label: "Especialidad",

                                            value:

                                                teacher.specialty ||

                                                "No registrada"

                                        }

                                    ]}

                                    onEdit={() =>

                                        handleEdit(teacher)

                                    }

                                    onDelete={() =>

                                        handleDelete(teacher)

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

                    selectedTeacher

                        ? "Editar docente"

                        : "Nuevo docente"

                }

            >

                <TeacherForm

                    teacher={selectedTeacher}

                    onSaved={async () => {

                        await loadTeachers();

                        handleCloseModal();

                    }}

                    onCancel={handleCloseModal}

                />

            </SettingModal>

            <ConfirmModal

                isOpen={deleteModalOpen}

                title="Eliminar docente"

                message={`¿Deseas eliminar al docente "${teacherToDelete?.name}"? Esta acción no se puede deshacer.`}

                confirmText="Eliminar"

                cancelText="Cancelar"

                loading={deleting}

                onConfirm={confirmDelete}

                onCancel={() => {

                    setDeleteModalOpen(false);

                    setTeacherToDelete(null);

                }}

            />

        </>

    );

}