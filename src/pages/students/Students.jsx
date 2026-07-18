import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import PageHeader from "../../components/layout/PageHeader";
import StudentToolbar from "../../components/students/StudentToolbar";
import StudentTable from "../../components/students/StudentTable";
import StudentModal from "../../components/students/StudentModal";
import StudentForm from "../../components/students/StudentForm";
import ConfirmModal from "../../components/ui/ConfirmModal";
import StudentViewModal from "../../components/students/StudentViewModal";

import {
    getStudents,
    deleteStudent
} from "../../firebase/students";

export default function Students() {

    const [students, setStudents] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedStudent, setSelectedStudent] = useState(null);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const [studentToDelete, setStudentToDelete] = useState(null);

    const [viewOpen, setViewOpen] = useState(false);

    async function loadStudents() {

        try {

            const data = await getStudents();

            setStudents(data);

        } catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar los estudiantes.");

        }

    }

    useEffect(() => {

        loadStudents();

    }, []);

    function handleNewStudent() {

        setSelectedStudent(null);

        setOpenModal(true);

    }

    function handleEdit(student) {

        setSelectedStudent(student);

        setOpenModal(true);

    }

    function handleViewStudent(student) {

    setSelectedStudent(student);

    setViewOpen(true);

}

   function handleDelete(student) {

    console.log("Eliminar:", student);
    setStudentToDelete(student);

    setConfirmOpen(true);

}

async function confirmDeleteStudent() {

    if (!studentToDelete) return;

    try {

        await deleteStudent(studentToDelete.id);

        toast.success("Estudiante eliminado correctamente.");

        setConfirmOpen(false);

        setStudentToDelete(null);

        loadStudents();

    } catch (error) {

        console.error(error);

        toast.error("No se pudo eliminar el estudiante.");

    }

}

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedStudent(null);

    }

    async function handleStudentSaved() {

        await loadStudents();

        handleCloseModal();

    }
    
    return (

        <>

            <PageHeader
                title="Estudiantes"
                description="Gestiona todos los estudiantes registrados."
            />

            <StudentToolbar
                onNewStudent={handleNewStudent}
            />

            <StudentTable
    students={students}
    onEdit={handleEdit}
    onDelete={handleDelete}
    onView={handleViewStudent}
/>

            <StudentModal

                isOpen={openModal}

                onClose={handleCloseModal}

                title={
                    selectedStudent
                        ? "Editar estudiante"
                        : "Registrar estudiante"
                }

            >

                <StudentForm

                    student={selectedStudent}

                    onStudentSaved={handleStudentSaved}

                />

            </StudentModal>

            <StudentViewModal
    open={viewOpen}
    student={selectedStudent}
    onClose={() => {
        setViewOpen(false);
        setSelectedStudent(null);
    }}
/>


            <ConfirmModal
    isOpen={confirmOpen}
    title="Eliminar estudiante"
    message={
        studentToDelete
            ? `¿Deseas eliminar a ${studentToDelete.fullName}? Esta acción no se puede deshacer.`
            : ""
    }
    confirmText="Eliminar"
    cancelText="Cancelar"
    onConfirm={confirmDeleteStudent}
    onCancel={() => {
        setConfirmOpen(false);
        setStudentToDelete(null);
    }}
/>          
        </>

    );

}

