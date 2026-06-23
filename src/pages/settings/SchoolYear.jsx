import { useEffect, useState } from "react";

import SettingHeader from "../../components/settings/SettingHeader";
import SettingToolbar from "../../components/settings/SettingToolbar";
import SettingCard from "../../components/settings/SettingCard";
import SettingModal from "../../components/settings/SettingModal";
import SettingEmpty from "../../components/settings/SettingEmpty";

import SchoolYearForm from "../../components/settings/SchoolYearForm";

import {
    getSchoolYears,
    deleteSchoolYear
} from "../../firebase/schoolYears";

import toast from "react-hot-toast";

export default function SchoolYear() {

    const [search, setSearch] = useState("");

    const [schoolYears, setSchoolYears] = useState([]);

    const [openModal, setOpenModal] = useState(false);

    const [selectedSchoolYear, setSelectedSchoolYear] = useState(null);

    async function loadSchoolYears() {

        try {

            const data = await getSchoolYears();

            setSchoolYears(data);

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudieron cargar los años escolares.");

        }

    }

    useEffect(() => {

        loadSchoolYears();

    }, []);

    const filteredSchoolYears = schoolYears.filter((year) =>
        year.name
            ?.toLowerCase()
            .includes(search.toLowerCase())
    );

    const statusColors = {

        Activo: "green",

        Planificado: "blue",

        Cerrado: "gray"

    };

    function handleNew() {

        setSelectedSchoolYear(null);

        setOpenModal(true);

    }

    function handleEdit(year) {

        setSelectedSchoolYear(year);

        setOpenModal(true);

    }

    async function handleDelete(year) {

        const confirmDelete = window.confirm(

            `¿Deseas eliminar el año escolar ${year.name}?`

        );

        if (!confirmDelete) return;

        try {

            await deleteSchoolYear(year.id);

            toast.success("Año escolar eliminado.");

            await loadSchoolYears();

        }

        catch (error) {

            console.error(error);

            toast.error("No se pudo eliminar.");

        }

    }

    function handleCloseModal() {

        setOpenModal(false);

        setSelectedSchoolYear(null);

    }

    return (

        <>

            <SettingHeader
                title="Años escolares"
                description="Administra los períodos escolares del sistema."
            />

            <SettingToolbar
                search={search}
                setSearch={setSearch}
                onNew={handleNew}
                buttonText="Nuevo año"
            />

            {

                filteredSchoolYears.length === 0 ? (

                    <SettingEmpty
                        title="No existen años escolares."
                        description="Presiona el botón 'Nuevo año' para comenzar."
                    />

                ) : (

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {

                            filteredSchoolYears.map((year) => (

                                <SettingCard

                                    key={year.id}

                                    title={year.name}

                                    status={year.status}

                                    statusColor={statusColors[year.status]}

                                    info={[

                                        {
                                            label: "Inicio",
                                            value: year.startDate
                                        },

                                        {
                                            label: "Fin",
                                            value: year.endDate
                                        },

                                        {
                                            label: "Semestres",
                                            value: year.semesters
                                        },

                                        {
                                            label: "Parciales",
                                            value: year.partials
                                        },

                                        {
                                            label: "Escala",
                                            value: year.gradingScale
                                        }

                                    ]}

                                    onEdit={() => handleEdit(year)}

                                    onDelete={() => handleDelete(year)}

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
                    selectedSchoolYear
                        ? "Editar año escolar"
                        : "Nuevo año escolar"
                }

            >

                <SchoolYearForm

                    schoolYear={selectedSchoolYear}

                    onCancel={handleCloseModal}

                    onSaved={async () => {

                        await loadSchoolYears();

                        handleCloseModal();

                    }}

                />

            </SettingModal>

        </>

    );

}