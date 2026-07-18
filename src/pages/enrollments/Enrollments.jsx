import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import PageHeader from "../../components/layout/PageHeader";

import EnrollmentToolbar from "../../components/enrollments/EnrollmentToolbar";
import EnrollmentTable from "../../components/enrollments/EnrollmentTable";
import EnrollmentModal from "../../components/enrollments/EnrollmentModal";
import EnrollmentForm from "../../components/enrollments/EnrollmentForm";

import ConfirmModal from "../../components/ui/ConfirmModal";

import {
    getEnrollments,
    deleteEnrollment
} from "../../firebase/enrollments";

import { getStudents } from "../../firebase/students";
import { getSchoolYears } from "../../firebase/schoolYears";
import { getGrades } from "../../firebase/grades";
import { getSections } from "../../firebase/sections";

export default function Enrollments() {

    const [search, setSearch] = useState("");

    const [enrollments, setEnrollments] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedEnrollment, setSelectedEnrollment] = useState(null);

    const [confirmOpen, setConfirmOpen] = useState(false);

    const [enrollmentToDelete, setEnrollmentToDelete] = useState(null);

    const [deleting, setDeleting] = useState(false);

    async function loadEnrollments() {

    try {

        const enrollmentsData = await getEnrollments();

        const students = await getStudents();

        const schoolYears = await getSchoolYears();

        const grades = await getGrades();

        const sections = await getSections();

        const studentsMap = {};

        students.forEach((student) => {

            studentsMap[student.id] = student.fullName;

        });

        const schoolYearsMap = {};

        schoolYears.forEach((year) => {

            schoolYearsMap[year.id] = year.name;

        });

        const gradesMap = {};

        grades.forEach((grade) => {

            gradesMap[grade.id] = grade.name;

        });

        const sectionsMap = {};

        sections.forEach((section) => {

            sectionsMap[section.id] = section.name;

        });

        const data = enrollmentsData.map((enrollment) => ({

            ...enrollment,

            studentName:

                studentsMap[enrollment.studentId] ?? "No encontrado",

            schoolYearName:

                schoolYearsMap[enrollment.schoolYearId] ?? "No encontrado",

            gradeName:

                gradesMap[enrollment.gradeId] ?? "No encontrado",

            sectionName:

                sectionsMap[enrollment.sectionId] ?? "No encontrado"

        }));

        setEnrollments(data);

    }

    catch (error) {

        console.error(error);

        toast.error("No se pudieron cargar las matrículas.");

    }

}
useEffect(() => {

    loadEnrollments();

}, []);

const filteredEnrollments = enrollments.filter((enrollment) =>

    enrollment.studentName
        ?.toLowerCase()
        .includes(search.toLowerCase())

);

function handleNew() {

    setSelectedEnrollment(null);

    setOpenModal(true);

}

function handleEdit(enrollment) {

    setSelectedEnrollment(enrollment);

    setOpenModal(true);

}

function handleCloseModal() {

    setOpenModal(false);

    setSelectedEnrollment(null);

}

function handleDelete(enrollment) {

    setEnrollmentToDelete(enrollment);

    setConfirmOpen(true);

}

async function confirmDelete() {

    if (!enrollmentToDelete) return;

    setDeleting(true);

    try {

        await deleteEnrollment(enrollmentToDelete.id);

        toast.success("Matrícula eliminada.");

        await loadEnrollments();

    }

    catch (error) {

        console.error(error);

        toast.error("No se pudo eliminar la matrícula.");

    }

    finally {

        setDeleting(false);

        setConfirmOpen(false);

        setEnrollmentToDelete(null);

    }

}
return (

    <>

        <PageHeader

            title="Matrículas"

            description="Administra las matrículas de los estudiantes."

        />

        <EnrollmentToolbar

            search={search}

            setSearch={setSearch}

            onNew={handleNew}

        />

        {

            filteredEnrollments.length === 0 ?

            (

                <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white py-20 text-center text-gray-500">

                    No existen matrículas registradas.

                </div>

            )

            :

            (

                <EnrollmentTable

                    enrollments={filteredEnrollments}

                    onEdit={handleEdit}

                    onDelete={handleDelete}

                />

            )

        }

        <EnrollmentModal

            isOpen={openModal}

            onClose={handleCloseModal}

            title={

                selectedEnrollment

                    ? "Editar matrícula"

                    : "Nueva matrícula"

            }

        >

            <EnrollmentForm

                enrollment={selectedEnrollment}

                onCancel={handleCloseModal}

                onSaved={async () => {

                    await loadEnrollments();

                    handleCloseModal();

                }}

            />

        </EnrollmentModal>

        <ConfirmModal

            isOpen={confirmOpen}

            title="Eliminar matrícula"

            message={`¿Deseas eliminar la matrícula de ${enrollmentToDelete?.studentName}? Esta acción no se puede deshacer.`}

            confirmText="Eliminar"

            cancelText="Cancelar"

            loading={deleting}

            onConfirm={confirmDelete}

            onCancel={() => {

                setConfirmOpen(false);

                setEnrollmentToDelete(null);

            }}

        />

    </>

);

}