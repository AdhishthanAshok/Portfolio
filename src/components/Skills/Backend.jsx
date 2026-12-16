import { ShieldCheck, Network, Layers } from "lucide-react";

const Backend = () => {
    return (
        <div className="w-full max-w-4xl px-4 md:px-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-left py-6 text-slate-900 dark:text-white">
                Backend &amp; Cloud
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-10 md:gap-16 pb-10">

                {/* FastAPI */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg"
                        alt="FastAPI"
                        data-tooltip-target="tooltip-backend-1"
                    />
                    <div id="tooltip-backend-1" role="tooltip" className="tooltip-content">
                        FastAPI
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Node.js */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110"
                        src="https://img.icons8.com/?size=100&id=54087&format=png&color=000000"
                        alt="Node.js"
                        data-tooltip-target="tooltip-backend-2"
                    />
                    <div id="tooltip-backend-2" role="tooltip" className="tooltip-content">
                        Node.js
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* REST APIs */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://img.icons8.com/?size=100&id=21896&format=png&color=000000"
                        alt="REST API"
                        data-tooltip-target="tooltip-backend-3"
                    />
                    <div id="tooltip-backend-3" role="tooltip" className="tooltip-content">
                        REST APIs
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Microservices */}
                <div className="relative group">
                    <img
                        className="h-auto w-20 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://img.icons8.com/?size=100&id=JW5gJygyxzwI&format=png&color=000000"
                        alt="Microservices"
                        data-tooltip-target="tooltip-backend-4"
                    />
                    <div id="tooltip-backend-4" role="tooltip" className="tooltip-content">
                        Microservices
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Async / Asyncio */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://img.icons8.com/?size=100&id=wpAS1DRPgCop&format=png&color=000000"
                        alt="Async / Asyncio"
                        data-tooltip-target="tooltip-backend-5"
                    />
                    <div id="tooltip-backend-5" role="tooltip" className="tooltip-content">
                        Async / Asyncio
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Pydantic */}
                <div className="relative group">
                    <div
                        className="h-16 w-16 rounded-lg hover:scale-110 bg-white p-1 flex items-center justify-center text-pink-600"
                        data-tooltip-target="tooltip-backend-10"
                    >
                        <ShieldCheck className="w-10 h-10" />
                    </div>
                    <div id="tooltip-backend-10" role="tooltip" className="tooltip-content">
                        Pydantic
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* System Design */}
                <div className="relative group">
                    <div
                        className="h-16 w-16 rounded-lg hover:scale-110 bg-white p-1 flex items-center justify-center text-indigo-600"
                        data-tooltip-target="tooltip-backend-11"
                    >
                        <Network className="w-10 h-10" />
                    </div>
                    <div id="tooltip-backend-11" role="tooltip" className="tooltip-content">
                        System Design
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Background Job Processing (ARQ) */}
                <div className="relative group">
                    <div
                        className="h-16 w-16 rounded-lg hover:scale-110 bg-white p-1 flex items-center justify-center text-emerald-600"
                        data-tooltip-target="tooltip-backend-12"
                    >
                        <Layers className="w-10 h-10" />
                    </div>
                    <div id="tooltip-backend-12" role="tooltip" className="tooltip-content">
                        Background Job Processing (ARQ)
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* AWS */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://img.icons8.com/?size=100&id=wU62u24brJ44&format=png&color=000000"
                        alt="AWS"
                        data-tooltip-target="tooltip-backend-6"
                    />
                    <div id="tooltip-backend-6" role="tooltip" className="tooltip-content">
                        AWS
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Amazon S3 */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://img.icons8.com/?size=100&id=25728&format=png&color=000000"
                        alt="Amazon S3"
                        data-tooltip-target="tooltip-backend-7"
                    />
                    <div id="tooltip-backend-7" role="tooltip" className="tooltip-content">
                        Amazon S3
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* EC2 */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://img.icons8.com/?size=100&id=heQa_XKLT3nf&format=png&color=000000"
                        alt="EC2"
                        data-tooltip-target="tooltip-backend-8"
                    />
                    <div id="tooltip-backend-8" role="tooltip" className="tooltip-content">
                        EC2
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* GCP / Google Cloud Storage */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://img.icons8.com/?size=100&id=20774&format=png&color=000000"
                        alt="GCP / Google Cloud Storage"
                        data-tooltip-target="tooltip-backend-9"
                    />
                    <div id="tooltip-backend-9" role="tooltip" className="tooltip-content">
                        GCP / Google Cloud Storage
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Backend;