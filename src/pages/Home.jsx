import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Typewriter from "typewriter-effect";
import RegularActivities from "../components/Home/RegularActivities";
import RecentActivities from "../components/Home/RecentActivities";
import Certifications from "../components/Home/Certifications";
import Resume from "../components/Home/Resume";

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLoaded(true);
    }
  }, []);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 transition-colors duration-200 ease-out">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 flex flex-col items-center">
        <span className="inline-block px-3.5 py-1 text-xs sm:text-sm font-semibold rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
          An Engineer, not a Frameworker
        </span>

        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-10 py-8 sm:py-12">
          <div className="flex-1 text-center md:text-left space-y-2">
            <p className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-700 dark:text-slate-300">
              Hello, I&apos;m
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Adhishthan <span className="text-indigo-600 dark:text-indigo-400">Ashok</span>
            </h1>
            <div className="pt-2 text-lg sm:text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-200">
              <span>I build </span>
              <span className="text-indigo-600 dark:text-indigo-400 inline-block">
                <Typewriter
                  options={{
                    strings: [
                      "Backend & AI Systems",
                      "LLM Agents & Tool Calling",
                      "Scalable APIs & Microservices",
                      "High-Frequency Data Pipelines",
                    ],
                    autoStart: true,
                    loop: true,
                    delete: false,
                  }}
                />
              </span>
            </div>
          </div>
          <div className="flex-shrink-0 flex items-center justify-center">
            <div
              className="w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72
                        flex items-center justify-center rounded-full
                        border border-slate-200 dark:border-slate-800
                        bg-white dark:bg-slate-900 p-1 shadow-sm overflow-hidden"
            >
              <img
                ref={imgRef}
                src="/Hero_Pic.png"
                alt="Adhishthan Ashok"
                onLoad={handleImageLoad}
                className={`w-full h-full object-contain object-center
                  transition-transform duration-200 ease-out
                  hover:scale-[1.03]
                  ${isLoaded ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          </div>
        </div>

        <Resume />

        <div className="mt-8">
          <Link
            to="/skills"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-sm transition-colors duration-150 ease-out"
          >
            <span>Know my Tech Stack</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <Certifications />
        <RecentActivities />
        <RegularActivities />
      </div>
    </div>
  );
};

export default Home;
