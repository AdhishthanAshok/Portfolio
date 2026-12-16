import { Link2, TreeDeciduous, Database, Sparkles, Wrench, BookOpen } from "lucide-react";

const AISkills = () => {
    const aiSkills = [
        {
            id: "tooltip-ai-1",
            name: "LangChain",
            icon: <Link2 className="w-10 h-10 text-emerald-600" />,
        },
        {
            id: "tooltip-ai-2",
            name: "LightGBM",
            icon: <TreeDeciduous className="w-10 h-10 text-green-600" />,
        },
        {
            id: "tooltip-ai-3",
            name: "Vector Databases",
            icon: <Database className="w-10 h-10 text-indigo-600" />,
        },
        {
            id: "tooltip-ai-4",
            name: "Embeddings",
            icon: <Sparkles className="w-10 h-10 text-purple-600" />,
        },
        {
            id: "tooltip-ai-5",
            name: "Tool Calling",
            icon: <Wrench className="w-10 h-10 text-amber-600" />,
        },
        {
            id: "tooltip-ai-6",
            name: "OpenAI API",
            imgSrc: "https://img.icons8.com/?size=100&id=kTuxVYRKeKEY&format=png&color=000000",
        },
        {
            id: "tooltip-ai-7",
            name: "RAG",
            icon: <BookOpen className="w-10 h-10 text-blue-600" />,
        },
        {
            id: "tooltip-ai-8",
            name: "Vertex AI",
            imgSrc: "https://img.icons8.com/?size=100&id=20774&format=png&color=000000",
        },
    ];

    return (
        <div className="w-full max-w-4xl px-4 md:px-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-left py-6 text-slate-900 dark:text-white">
                AI &amp; Machine Learning
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-10 md:gap-16 pb-10">
                {aiSkills.map((skill) => (
                    <div key={skill.id} className="relative group">
                        {skill.imgSrc ? (
                            <img
                                className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                                src={skill.imgSrc}
                                alt={skill.name}
                                data-tooltip-target={skill.id}
                            />
                        ) : (
                            <div
                                className="h-16 w-16 rounded-lg hover:scale-110 bg-white p-1 flex items-center justify-center"
                                data-tooltip-target={skill.id}
                            >
                                {skill.icon}
                            </div>
                        )}
                        <div id={skill.id} role="tooltip" className="tooltip-content">
                            {skill.name}
                            <div className="tooltip-arrow"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AISkills;
