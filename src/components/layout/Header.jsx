import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { to: "/report", label: "Report" },
  { to: "/ngos", label: "NGOs" },
  { to: "/map", label: "Map" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/analytics", label: "Analytics" },
  { to: "/fundraising", label: "Fundraising" },
  { to: "/tracking", label: "Tracking" },
];

function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white/80 backdrop-blur sticky top-0 z-40 shadow"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            className="w-10 h-10 rounded-full bg-pink-300 flex items-center justify-center text-white font-bold hover:scale-110 transition-all"
            whileHover={{ rotate: 360 }}
          >
            CT
          </motion.div>
          <div className="text-lg font-bold text-pink-600">CareTails</div>
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="hover:text-pink-600 px-3 py-1 rounded-lg hover:bg-pink-50 transition-all"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

export default Header;
