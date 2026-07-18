export default function PeriodTabs({

    selectedPeriod,

    onChange

}) {

    const periods = [

        {

            value: 1,

            label: "I Parcial"

        },

        {

            value: 2,

            label: "II Parcial"

        },

        {

            value: 3,

            label: "III Parcial"

        },

        {

            value: 4,

            label: "IV Parcial"

        }

    ];

    return (

        <div className="mb-6 flex flex-wrap gap-3">

            {

                periods.map((period)=>(

                    <button

                        key={period.value}

                        type="button"

                        onClick={() =>

                            onChange(period.value)

                        }

                        className={`

                            rounded-xl

                            px-5

                            py-3

                            font-medium

                            transition-all

                            duration-300

                            ${

                                selectedPeriod === period.value

                                ?

                                "bg-blue-700 text-white shadow"

                                :

                                "bg-white border border-gray-300 text-gray-700 hover:bg-blue-50"

                            }

                        `}

                    >

                        {period.label}

                    </button>

                ))

            }

        </div>

    );

}