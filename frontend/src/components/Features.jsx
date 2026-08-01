import { FaCode, FaFileAlt, FaBolt } from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaCode size={40} />,
      title: "Code Summarization",
      desc: "Understand complex code instantly with AI-generated summaries.",
    },
    {
      icon: <FaFileAlt size={40} />,
      title: "Documentation",
      desc: "Automatically generate clean and professional documentation.",
    },
    {
      icon: <FaBolt size={40} />,
      title: "README Generator",
      desc: "Generate professional GitHub README files in seconds.",
    },
  ];

  return (
    <section
      id="features"
      className="bg-slate-950 py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-cyan-400 transition duration-300"
            >
              <div className="text-cyan-400 mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold text-white mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;