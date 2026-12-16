const AboutmeCard = ({ title, date, description, position, icon: Icon }) => {
  const isLeft = position === "left";

  return (
    <div className="relative mb-8 sm:mb-12 last:mb-0 group">
      <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-600 dark:border-indigo-500 items-center justify-center z-10 shadow-sm group-hover:scale-110 transition-transform duration-150 ease-out">
        <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
      </div>

      <div
        className={`flex items-center w-full ${
          isLeft ? "justify-start" : "justify-end"
        }`}
      >
        <div
          className={`w-full sm:w-[45%] ${
            isLeft ? "sm:text-right text-left" : "text-left"
          }`}
        >
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out">
            <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider uppercase rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              {date}
            </span>

            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white mb-2 leading-snug">
              {title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutmeCard;
