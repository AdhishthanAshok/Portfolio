import { useState } from "react";
import { FileText, Download, ExternalLink, Check, Loader2 } from "lucide-react";

const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1TJYRqpklylvsuWxOjhL55KJ69vk77qmx";
const RESUME_PREVIEW_URL =
  "https://drive.google.com/file/d/1TJYRqpklylvsuWxOjhL55KJ69vk77qmx/view?usp=sharing";
const RESUME_FILENAME = "Adhishthan_Ashok_Resume.pdf";

const Resume = () => {
  const [status, setStatus] = useState("idle"); // "idle" | "downloading" | "downloaded"

  const handleDownload = () => {
    if (status === "downloading") return;
    setStatus("downloading");

    const link = document.createElement("a");
    link.href = RESUME_DOWNLOAD_URL;
    link.download = RESUME_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setStatus("downloaded");
    setTimeout(() => {
      setStatus("idle");
    }, 2500);
  };

  return (
    <div className="w-full max-w-2xl mt-8">
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-150 ease-out">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="h-11 w-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
                Resume
              </h2>
              <span className="px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                PDF
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-0.5">
              AI Software Engineer &amp; Backend Systems
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:flex-shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            disabled={status === "downloading"}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-sm transition-colors duration-150 ease-out disabled:opacity-70 disabled:cursor-wait"
          >
            {status === "downloading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Starting...</span>
              </>
            ) : status === "downloaded" ? (
              <>
                <Check className="w-4 h-4" />
                <span>Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </>
            )}
          </button>

          <a
            href={RESUME_PREVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150 ease-out"
          >
            <span>Preview PDF</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resume;
