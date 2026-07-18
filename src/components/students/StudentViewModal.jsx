import StudentModal from "./StudentModal";
import Button from "../ui/Button";

export default function StudentViewModal({
    open,
    student,
    onClose,
}) {

    if (!student) return null;

    return (

        <StudentModal
            isOpen={open}
            onClose={onClose}
            title="Información del estudiante"
        >

            <div className="space-y-6">

                <div className="grid grid-cols-2 gap-4">

                    <div>
                        <p className="text-sm text-gray-500">
                            Código
                        </p>

                        <p className="font-medium">
                            {student.code}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Estado
                        </p>

                        <p className="font-medium">
                            {student.status}
                        </p>
                    </div>

                </div>

                <hr />

                <div className="grid grid-cols-2 gap-4">

                    <div>
                        <p className="text-sm text-gray-500">
                            Nombres
                        </p>

                        <p>
                            {student.firstName}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Apellidos
                        </p>

                        <p>
                            {student.lastName}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Sexo
                        </p>

                        <p>
                            {student.gender}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Fecha de nacimiento
                        </p>

                        <p>
                            {student.birthDate}
                        </p>
                    </div>

                </div>

                <hr />

                <div className="grid grid-cols-2 gap-4">

                    <div>
                        <p className="text-sm text-gray-500">
                            Tutor
                        </p>

                        <p>
                            {student.guardian}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Teléfono
                        </p>

                        <p>
                            {student.phone}
                        </p>
                    </div>

                </div>

                <div>

                    <p className="text-sm text-gray-500">
                        Dirección
                    </p>

                    <p>
                        {student.address}
                    </p>

                </div>

                <div className="flex justify-end">

                    <Button
                        type="button"
                        onClick={onClose}
                    >
                        Cerrar
                    </Button>

                </div>

            </div>

        </StudentModal>

    );

}