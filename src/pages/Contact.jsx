import { Mail, Calendar, MessageSquare } from 'lucide-react'

export default function Contact() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">Contact</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Let's automate your business
                    </p>
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Ready to streamline your operations? Get in touch to discuss how we can work together.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-xl sm:mt-20">
                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label htmlFor="name" className="block text-sm font-semibold leading-6 text-slate-900">
                                Name
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    autoComplete="given-name"
                                    className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="email" className="block text-sm font-semibold leading-6 text-slate-900">
                                Email
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    autoComplete="email"
                                    className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="message" className="block text-sm font-semibold leading-6 text-slate-900">
                                Message
                            </label>
                            <div className="mt-2.5">
                                <textarea
                                    name="message"
                                    id="message"
                                    rows={4}
                                    className="block w-full rounded-md border-0 px-3.5 py-2 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-10">
                        <button
                            type="submit"
                            className="block w-full rounded-md bg-slate-900 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                            Send Message
                        </button>
                    </div>

                    <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 text-center">
                        <div className="flex flex-col items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                                <Mail className="h-6 w-6 text-slate-900" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold text-slate-900">Email</h3>
                            <a href="mailto:tumusimedavid14@gmail.com" className="mt-2 text-sm text-blue-600 hover:text-blue-500">
                                tumusimedavid14@gmail.com
                            </a>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                                <Calendar className="h-6 w-6 text-slate-900" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold text-slate-900">Book a Call</h3>
                            <a href="https://calendly.com/tumusimedavid/30min" target="_blank" rel="noopener noreferrer" className="mt-2 text-sm text-blue-600 hover:text-blue-500">
                                Schedule a meeting
                            </a>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                                <MessageSquare className="h-6 w-6 text-slate-900" />
                            </div>
                            <h3 className="mt-4 text-base font-semibold text-slate-900">Socials</h3>
                            <div className="mt-2 flex flex-col gap-1 text-sm text-slate-600">
                                <a href="https://www.linkedin.com/in/tumusime-david/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">LinkedIn</a>
                                <a href="https://github.dev/2musime/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">GitHub</a>
                                <a href="https://www.instagram.com/2musime/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Instagram</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
