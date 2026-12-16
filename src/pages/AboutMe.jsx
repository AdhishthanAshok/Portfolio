import AboutmeCard from "../components/AboutmeCard.jsx";
import {
  Code,
  Terminal,
  GraduationCap,
  Briefcase,
  Award,
  Rocket,
} from "lucide-react";

const milestones = [
  {
    title: "Introduced to HTML",
    date: "2016",
    description:
      "The spark that started it all. Began exploring the building blocks of the web.",
    icon: Code,
    position: "left",
  },
  {
    title: "First Program: Train Reservation",
    date: "2018",
    description:
      "Built a functional reservation form using pure HTML and CSS. My first step into logic and UI.",
    icon: Terminal,
    position: "right",
  },
  {
    title: "Academic Excellence",
    date: "2019 - 2021",
    description:
      "Completed 10th and 12th from Modern Public School (CBSE) with over 92% aggregate score.",
    icon: GraduationCap,
    position: "left",
  },
  {
    title: "B.Tech at JSSATE Noida",
    date: "2021 - 2025",
    description:
      "Pursued B.Tech in Information Technology, graduating with Honors and an 8.4 CGPA.",
    icon: Rocket,
    position: "right",
  },
  {
    title: "DSA Mastery & Problem Solving",
    date: "2022 - Present",
    description:
      "Mastered C++ and Data Structures & Algorithms. Solved 800+ problems and achieved a LeetCode rating of 1719.",
    icon: Code,
    position: "left",
  },
  {
    title: "IEEE Xplore Publication",
    date: "2025",
    description:
      "Published research paper 'Decentralized File Sharing using Blockchain' at IEEE OTCON 4.0 conference.",
    icon: Award,
    position: "right",
  },
  {
    title: "Software Engineer @ TecoreLabs",
    date: "Apr 2025 - Sep 2025",
    description:
      "Designed a microservices-based AI analytics platform and developed compliance automation tools using Node.js and Python.",
    icon: Briefcase,
    position: "left",
  },
  {
    title: "Software Engineer @ RavenCast Labs",
    date: "Oct 2025 - Jun 2026",
    description:
      "Architected LLM-powered agents and engineered high-frequency AWS S3-based data pipelines for real-time market analytics.",
    icon: Briefcase,
    position: "right",
  },
  {
    title: "AI Software Engineer cum Project Manager @ RavenCast Labs",
    date: "Jul 2026 - Present",
    description:
      "Leading AI engineering and project delivery—architecting production LLM workflows, scalable backend systems, and cross-functional execution.",
    icon: Rocket,
    position: "left",
  },
];

const AboutMe = () => {
  return (
    <div className="min-h-screen py-14 sm:py-20 px-4 bg-slate-50 dark:bg-slate-950 transition-colors duration-200 ease-out">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            My <span className="text-indigo-600 dark:text-indigo-400">Journey</span>
          </h1>
          <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="relative">
          <div className="hidden sm:block absolute left-1/2 -translate-x-1/2 w-px h-full bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-6">
            {milestones.map((item, index) => (
              <AboutmeCard key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
