import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        
        <Link
          to="/"
          className="text-2xl font-bold text-cyan-400"
        >
          CodeSaaS 🚀
        </Link>

        <div className="flex gap-8 text-gray-300">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>
        </div>

        <Link
          to="/login"
          className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl text-white"
        >
          Login
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;