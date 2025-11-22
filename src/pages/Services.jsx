import { CheckCircle2, Cpu, Workflow, MessageSquare, BarChart3, Mail } from 'lucide-react'

const services = [
    {
        title: 'AI-Powered Automation Workflows',
        description: 'End-to-end automation of complex business processes using AI agents and logic.',
        icon: Cpu,
    },
    {
        title: 'n8n Workflow Development',
        description: 'Custom workflow design and implementation using n8n for robust and scalable automation.',
        icon: Workflow,
    },
    {
        title: 'Custom LLM Integration',
        description: 'Integrating Large Language Models into your existing apps for smart text analysis and generation.',
        icon: MessageSquare,
    },
    {
        title: 'CRM & Marketing Automation',
        description: 'Streamline your sales and marketing funnels by connecting CRM, email, and lead tools.',
        icon: Mail,
    },
    {
        title: 'Dashboard & Monitoring',
        description: 'Real-time monitoring solutions to keep track of your automated processes and business metrics.',
        icon: BarChart3,
    },
    {
        title: 'AI Chatbots & Assistants',
        description: 'Intelligent chatbots that can handle customer queries or internal business operations.',
        icon: MessageSquare,
    },
]

export default function Services() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">Services</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Comprehensive Automation Solutions
                    </p>
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        I offer a range of services designed to modernize your business operations and free up your time.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {services.map((service) => (
                            <div key={service.title} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <service.icon className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                                    {service.title}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">{service.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}
