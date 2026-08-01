import { useNavigate } from "react-router-dom";

function Hero() {

  const navigate = useNavigate();

  return (

    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-slate-900"
    >

      <div className="text-center">

        <h1 className="text-6xl font-bold text-white">
          AI Powered
          <br />

          <span className="text-cyan-400">
            Code Summarization
          </span>

        </h1>

        <p className="mt-6 text-gray-400 text-xl">
          Generate summaries, documentation and README files using AI.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="mt-8 bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-xl text-white font-semibold"
        >
          Get Started
        </button>

      </div>

    </section>

  );
}

export default Hero;