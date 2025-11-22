import { CheckCircle } from 'lucide-react'

const values = [
    {
        name: 'Speed',
        description: 'Rapid development and deployment of automation solutions to get you results faster.',
    },
    {
        name: 'Efficiency',
        description: 'Optimizing processes to use fewer resources and eliminate waste.',
    },
    {
        name: 'Reliability',
        description: 'Building robust systems that work consistently and handle errors gracefully.',
    },
]

export default function About() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">About Me</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Using AI to eliminate tedious manual work
                    </p>
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        I'm an AI Automation Specialist dedicated to helping businesses scale by integrating intelligent workflows into their daily operations.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl lg:max-w-4xl">
                    <div className="text-base leading-7 text-slate-700">
                        <p className="mb-8">
                            With a background in software engineering and a passion for efficiency, I discovered that many businesses spend countless hours on repetitive tasks that could be easily automated. My mission is to reclaim that time for you, allowing your team to focus on high-value strategic work.
                        </p>
                        <p className="mb-8">
                            I specialize in low-code platforms like n8n and Make because they offer the perfect balance of speed and flexibility. Combined with the power of Large Language Models (LLMs), we can now automate tasks that previously required human intelligence, such as drafting emails, analyzing data, and making decisions based on complex criteria.
                        </p>
                    </div>

                    <div className="mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                            {values.map((value) => (
                                <div key={value.name} className="flex flex-col">
                                    <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                        <CheckCircle className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                                        {value.name}
                                    </dt>
                                    <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                        <p className="flex-auto">{value.description}</p>
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    )
}
