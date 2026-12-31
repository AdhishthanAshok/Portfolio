import ProjectCard from "../components/ProjectCard.jsx";
import { ArrowDown } from "lucide-react";

const Projects = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 px-4 sm:px-6 py-14 sm:py-20 transition-colors duration-200 ease-out">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Featured{" "}
            <span className="text-indigo-600 dark:text-indigo-400">Projects</span>
          </h1>
          <div className="h-1 w-20 bg-indigo-600 dark:bg-indigo-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-2">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white">
              Currently Learning:{" "}
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
              AI System Design
            </span>
          </p>
          <div className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300">
            <span>Selected Projects</span>
            <ArrowDown className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center items-stretch">
          <ProjectCard
            img="/PROJ8.png"
            title="KnowFlow AI"
            description="Multi-tenant AI knowledge platform with tenant-isolated storage, hybrid semantic/keyword search (RRF), citation-backed RAG, and async Redis/ARQ workflows with SSRF protection, deployed on AWS EC2 with Caddy."
            skills="Python, FastAPI, PostgreSQL (pgvector), Redis (ARQ), Docker, AWS (EC2, S3), Caddy, Next.js"
            live_link="https://knowflow-ai.duckdns.org/"
            code_link="https://github.com/AdhishthanAshok"
          />
          <ProjectCard
            img="/PROJ9.png"
            title="Smart AI Wardrobe & Styling Assistant"
            description="Full-stack digital wardrobe platform with item categorization, Google Gemini API context-aware outfit recommendations and shopping redundancy analysis, plus automated background removal and JWT auth."
            skills="Python, FastAPI, PostgreSQL, Redis, Next.js, Google Gemini API, rembg"
            live_link="https://ai-inventory-nu.vercel.app"
            code_link="https://github.com/AdhishthanAshok"
          />
          <ProjectCard
            img="/PROJ7.png"
            title="Textract — Precision Text Extraction"
            description="Intelligent document processing app using OCR and ICR to extract text and structured data from scanned forms, images, and UI documents, turning printed and handwritten content into editable, searchable formats."
            skills="Python, OpenCV, Tesseract OCR, PyTorch (ICR), FastAPI/Flask, React, TailwindCSS"
            live_link="https://textract-ui.vercel.app/"
            code_link="https://github.com/AdhishthanAshok/TextractUI"
          />
          <ProjectCard
            img="/PROJ6.png"
            title="Decentralized File Sharing System (IEEE Xplore)"
            description="Blockchain-based secure file sharing system using Ethereum smart contracts and IPFS/Pinata for tamper-resistant, decentralized storage and access control; published at IEEE OTCON 4.0."
            skills="Ether.js, Hardhat, Solidity, IPFS, React.js, TailwindCSS, Node.js, Express.js, Pinata"
            live_link="https://ieeexplore.ieee.org/document/11070915"
            code_link="https://github.com/AdhishthanAshok/Blockchain_Based_Secure_File_Sharing_System"
          />
          <ProjectCard
            img="/PROJ5.png"
            title="Vroom: Calling & Meeting App"
            description="Scalable video calling and meeting web app supporting up to 10k users/month with Clerk multi-platform auth, instant and scheduled rooms, screen sharing, and recording powered by Stream."
            skills="Next.js, TypeScript, Shadcn/ui, TailwindCSS, Clerk, Stream"
            live_link="https://vroom-calling.vercel.app/"
            code_link="https://github.com/AdhishthanAshok/Vroom-Call"
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
