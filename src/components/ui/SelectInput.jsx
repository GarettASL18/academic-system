export default function SelectInput({

    label,

    children,

    ...props

}) {

    return (

        <div>

            <label className="mb-2 block text-sm font-medium text-gray-700">

                {label}

            </label>

            <select

                {...props}

                className="
                    w-full
                    rounded-xl
                    border
                    border-gray-300
                    px-4
                    py-3
                    outline-none
                    transition
                    focus:border-blue-600
                    focus:ring-2
                    focus:ring-blue-200
                "

            >

                {children}

            </select>

        </div>

    )

}