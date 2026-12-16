import { BadgeCheck, ExternalLink } from "lucide-react";

const CERTIFICATIONS = [
  {
    title: "Machine Learning",
    issuer: "DeepLearning.AI & Stanford Online",
    url: "https://drive.google.com/file/d/1Ow1JO4ZRxB2CmtRiWG0pwQLiWJqXf8_F/view",
  },
  {
    title: "AI Agents and Agentic AI in Python",
    issuer: "Powered by Generative AI",
    url: "https://drive.google.com/file/d/1Er4xLuFW7sdk1syGWxMwxd0dZDCdGmzw/view",
  },
  {
    title: "AI-Powered Software and System Design",
    issuer: "Powered by Generative AI",
    url: "https://drive.google.com/file/d/1gf8Ws8M3pwA_6wWWSfi8iYoEt980RXve/view",
  },
  {
    title: "AWS Fundamentals",
    issuer: "AWS (Amazon Web Services)",
    url: "https://www.coursera.org/account/accomplishments/specialization/certificate/R6TCB5L3HB9B",
  },
];

const CertificationCard = ({ title, issuer, url }) => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out flex flex-col justify-between gap-4">
    <div className="flex items-start gap-4">
      <div className="h-11 w-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
        <BadgeCheck className="w-5 h-5" />
      </div>
      <div className="space-y-1">
        <h3 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-snug">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {issuer}
        </p>
      </div>
    </div>
    <div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
      >
        <span>View Certificate</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  </div>
);

const Certifications = () => {
  return (
    <section className="w-full max-w-4xl mt-16">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-8 text-center">
        Professional <span className="text-indigo-600 dark:text-indigo-400">Certifications</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CERTIFICATIONS.map((cert) => (
          <CertificationCard key={cert.title} {...cert} />
        ))}
      </div>
    </section>
  );
};

export default Certifications;
