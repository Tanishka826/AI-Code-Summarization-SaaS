import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer
      id="footer"
      className="bg-slate-950 border-t border-slate-800 mt-20"
    >
      <div className="max-w-7xl mx-auto px-8 py-14">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-3xl font-bold text-cyan-400 mb-4">
              CodeSaaS 🚀
            </h2>

            <p className="text-gray-400">
              AI-powered code summarization, documentation
              and README generation platform.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Product
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>Dashboard</li>
              <li>Pricing</li>
              <li>Documentation</li>
              <li>API</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>About</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect
            </h3>

            <div className="flex gap-5 text-cyan-400 text-2xl">
              <FaGithub />
              <FaLinkedin />
              <FaEnvelope />
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 CodeSaaS. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;