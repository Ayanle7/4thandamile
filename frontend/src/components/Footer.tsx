const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <div>
            <h2 className="text-lg font-bold">4TH & MILE</h2>
            <p className="mt-1 text-sm text-slate-400">
              NFL stats, schedules and team information.
            </p>
          </div>

          <div className="flex gap-6 text-sm text-slate-400">
            <a className="cursor-pointer hover:text-white">Schedule</a>
            <a className="cursor-pointer hover:text-white">Division</a>
            <a className="cursor-pointer hover:text-white">Rosters</a>
            <a className="cursor-pointer hover:text-white">Contact</a>
          </div>

        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © 2026 4th & Mile
        </div>
      </div>
    </footer>
  );
};

export default Footer;