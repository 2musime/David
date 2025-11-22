import { ArrowUpRight } from 'lucide-react'

const projects = [
    {
        id: 1,
        title: 'Marketing Automation Workflow',
        description: 'Automated lead scoring and nurturing system using n8n and HubSpot. Reduced manual qualification time by 70%.',
        tags: ['n8n', 'HubSpot', 'OpenAI'],
    },
    {
        id: 2,
        title: 'AI Email Responder',
        description: 'Intelligent email classification and auto-response system for customer support inquiries.',
        tags: ['Gmail API', 'GPT-4', 'Python'],
    },
    {
        id: 3,
        title: 'Lead Qualification System',
        description: 'Real-time lead enrichment and qualification pipeline connected to Slack for instant notifications.',
        tags: ['Clearbit', 'Slack', 'Airtable'],
    },
    {
        id: 4,
        title: 'Finance Reporting Automation',
        description: 'Automated weekly financial reporting generation from Xero/QuickBooks to Google Sheets and PDF.',
        tags: ['Xero', 'Google Sheets', 'Make.com'],
    },
    {
        id: 5,
        title: 'Internal Knowledge Chatbot',
        description: 'Custom RAG-based chatbot trained on internal documentation to answer employee questions.',
        tags: ['LangChain', 'Pinecone', 'React'],
    },
    {
        id: 6,
        title: 'Custom API Connectors',
        description: 'Built custom API integrations between legacy ERP systems and modern SaaS tools.',
        tags: ['Node.js', 'REST APIs', 'Docker'],
    },
]

export default function Portfolio() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">Portfolio</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Recent Projects & Case Studies
                    </p>
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Explore how I've helped businesses transform their operations with intelligent automation.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {projects.map((project) => (
                        <article key={project.id} className="flex flex-col items-start justify-between p-6 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                            <div className="flex items-center gap-x-4 text-xs">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="relative z-10 rounded-full bg-slate-200 px-3 py-1.5 font-medium text-slate-600"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="group relative">
                                <h3 className="mt-3 text-lg font-semibold leading-6 text-slate-900 group-hover:text-slate-600">
                                    <a href="#">
                                        <span className="absolute inset-0" />
                                        {project.title}
                                    </a>
                                </h3>
                                <p className="mt-5 line-clamp-3 text-sm leading-6 text-slate-600">{project.description}</p>
                            </div>
                            <div className="relative mt-8 flex items-center gap-x-4">
                                <div className="text-sm leading-6">
                                    <p className="font-semibold text-slate-900">
                                        <a href="#" className="flex items-center gap-1 text-blue-600 hover:text-blue-500">
                                            View Case Study <ArrowUpRight className="h-4 w-4" />
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    )
}
