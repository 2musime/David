import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Bot, Database, Layout, Code } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl"
                        >
                            David TUM – AI Automation Specialist
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mt-6 text-lg leading-8 text-slate-600"
                        >
                            I help companies automate tasks, streamline operations, and scale using AI + low-code tools.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mt-10 flex items-center justify-center gap-x-6"
                        >
                            <Link
                                to="/contact"
                                className="rounded-md bg-slate-900 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
                            >
                                Book a Consultation
                            </Link>
                            <Link to="/services" className="text-sm font-semibold leading-6 text-slate-900">
                                View Services <span aria-hidden="true">→</span>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Highlights Section */}
            <div className="bg-slate-50 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-blue-600">What I Do</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Automate your business with intelligent workflows
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            Leverage the power of AI and low-code platforms to reduce manual work and increase efficiency.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-slate-900">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900">
                                        <Zap className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    Workflow Automation
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-600">
                                    Connect your favorite apps (Slack, Gmail, Notion) to create seamless automated workflows.
                                </dd>
                            </div>
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-slate-900">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900">
                                        <Bot className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    AI Integration
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-600">
                                    Implement LLMs like GPT-4 to handle complex text processing, summarization, and generation tasks.
                                </dd>
                            </div>
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-slate-900">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900">
                                        <Database className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    Data Sync
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-600">
                                    Keep your CRMs, databases, and spreadsheets in sync automatically without manual data entry.
                                </dd>
                            </div>
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-slate-900">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900">
                                        <Layout className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    Custom Dashboards
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-slate-600">
                                    Visualize your business data with custom dashboards connected to your automated pipelines.
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>

            {/* Tools Section */}
            <div className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-center text-lg font-semibold leading-8 text-slate-900">
                        Powered by modern tools and technologies
                    </h2>
                    <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
                        <div className="col-span-2 max-h-12 w-full object-contain lg:col-span-1 text-center font-bold text-slate-500 text-xl">n8n</div>
                        <div className="col-span-2 max-h-12 w-full object-contain lg:col-span-1 text-center font-bold text-slate-500 text-xl">OpenAI</div>
                        <div className="col-span-2 max-h-12 w-full object-contain lg:col-span-1 text-center font-bold text-slate-500 text-xl">Reactjs</div>
                        <div className="col-span-2 max-h-12 w-full object-contain lg:col-span-1 text-center font-bold text-slate-500 text-xl">Tailwind</div>
                        <div className="col-span-2 max-h-12 w-full object-contain lg:col-span-1 text-center font-bold text-slate-500 text-xl">Notion</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
