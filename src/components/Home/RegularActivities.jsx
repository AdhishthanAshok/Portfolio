const RegularActivities = () => {
  return (
    <section className="w-full max-w-4xl mt-16">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-8 text-center">
        Daily <span className="text-indigo-600 dark:text-indigo-400">Metrics</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-items-center">
        <a
          href="https://leetcode.com/u/adhishthanashok"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex justify-center p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out"
        >
          <img
            className="w-full max-w-sm h-auto rounded-lg transition-transform duration-150 ease-out hover:scale-[1.02]"
            src="https://leetcard.jacoblin.cool/adhishthanashok?ext=contest"
            alt="LeetCode activity"
          />
        </a>
        <a
          href="https://github.com/AdhishthanAshok"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex justify-center p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 dark:hover:border-indigo-500/40 transition-colors duration-150 ease-out"
        >
          <img
            className="w-full max-w-md h-auto rounded-lg transition-transform duration-150 ease-out hover:scale-[1.02]"
            src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=adhishthanashok&theme=aura_dark"
            alt="GitHub activity"
          />
        </a>
      </div>
    </section>
  );
};

export default RegularActivities;
