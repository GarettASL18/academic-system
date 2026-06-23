import { Inbox } from "lucide-react";

export default function SettingEmpty({

    title = "No hay registros.",

    description = "Presiona el botón Nuevo para comenzar."

}) {

    return (

        <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white py-20 text-center">

            <Inbox

                size={56}

                className="mx-auto text-gray-300"

            />

            <h2 className="mt-5 text-xl font-semibold text-gray-700">

                {title}

            </h2>

            <p className="mt-2 text-gray-500">

                {description}

            </p>

        </div>

    );

}