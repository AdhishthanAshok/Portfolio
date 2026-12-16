import Programming from "../components/Skills/Programming";
import Frontend from "../components/Skills/Frontend";
import Backend from "../components/Skills/Backend";
import AI from "../components/Skills/AI";
import Database from "../components/Skills/Database";
import Tools from "../components/Skills/Tools";
import CourseWork from "../components/Skills/CourseWork";

const TechStack = () => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-slate-50 dark:bg-slate-950 px-4 py-14 sm:py-20 transition-colors duration-200 ease-out">
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Tech <span className="text-indigo-600 dark:text-indigo-400">Stack</span>
        </h1>
        <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 mx-auto rounded-full mt-4" />
      </div>

      <Programming />
      <Backend />
      <AI />
      <Frontend />
      <Database />
      <Tools />
      <CourseWork />

      <div className="w-full flex justify-center mt-10">
        <div className="max-w-3xl w-full bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-colors duration-150 ease-out">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400 mb-2">
            Continuous Learning
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Not limited to these tools — I&apos;m always learning, exploring, and pushing boundaries to build reliable, scalable software.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
