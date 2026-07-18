import {
    Pencil,
    Trash2,
    Eye
} from "lucide-react";

export default function SettingCard({

    title,

    subtitle,

    status,

    statusColor = "green",

    info = [],

    onEdit,

    onDelete,

    onView,

    onExtraAction,

    extraActionLabel = "",

    hideDelete = false

}) {

    const statusStyles = {

        green: "bg-green-100 text-green-700",

        blue: "bg-blue-100 text-blue-700",

        orange: "bg-orange-100 text-orange-700",

        gray: "bg-gray-100 text-gray-700",

        red: "bg-red-100 text-red-700"

    };

    return (

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-start justify-between">

                <div>

                    <h2 className="text-xl font-semibold text-gray-800">

                        {title}

                    </h2>

                    {

                        subtitle && (

                            <p className="mt-1 text-sm text-gray-500">

                                {subtitle}

                            </p>

                        )

                    }

                </div>

                {

                    status && (

                        <span

                            className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[statusColor]}`}

                        >

                            {status}

                        </span>

                    )

                }

            </div>

            {

                info.length > 0 && (

                    <div className="mt-5 space-y-2">

                        {

                            info.map((item, index) => (

                                <div

                                    key={index}

                                    className="flex justify-between text-sm"

                                >

                                    <span className="text-gray-500">

                                        {item.label}

                                    </span>

                                    <span className="font-medium text-gray-700">

                                        {item.value}

                                    </span>

                                </div>

                            ))

                        }

                    </div>

                )

            }

            <div className="mt-6 flex items-center justify-between">

                {

                    onExtraAction && (

                        <button

                            onClick={onExtraAction}

                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"

                        >

                            {extraActionLabel}

                        </button>

                    )

                }

                <div className="flex gap-2">

                    {

                        onView && (

                            <button

                                onClick={onView}

                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-100"

                            >

                                <Eye size={18} />

                            </button>

                        )

                    }

                    {

                        onEdit && (

                            <button

                                onClick={onEdit}

                                className="rounded-lg p-2 text-amber-500 transition hover:bg-amber-100"

                            >

                                <Pencil size={18} />

                            </button>

                        )

                    }

                    {

                        !hideDelete && onDelete && (

                            <button

                                onClick={onDelete}

                                className="rounded-lg p-2 text-red-600 transition hover:bg-red-100"

                            >

                                <Trash2 size={18} />

                            </button>

                        )

                    }

                </div>

            </div>

        </div>

    );

}