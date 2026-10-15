import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <div>
            <h2 className="text-lg font-bold">4TH & A MILE</h2>
            <p className="mt-1 text-sm text-slate-400">
              NFL stats, schedules and team information.
            </p>
          </div>

          <div className="flex gap-6 text-sm text-slate-400">
            <Link
              to="/schedule"
              className="hover:text-white"
            >
              Schedule
            </Link>

            <Link
              to="/division"
              className="hover:text-white"
            >
              Division
            </Link>

            <Link
              to="/rosters"
              className="hover:text-white"
            >
              Rosters
            </Link>
          </div>

        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © 2026 4th & A Mile
        </div>
      </div>
    </footer>
  );
};

export default Footer;