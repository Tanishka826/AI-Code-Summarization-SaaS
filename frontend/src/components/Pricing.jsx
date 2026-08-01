function Pricing() {
    const plans = [
      {
        name: "Free",
        price: "₹0",
        features: [
          "10 AI Summaries / day",
          "Basic Documentation",
          "README Generator",
        ],
        button: "Get Started",
        highlight: false,
      },
      {
        name: "Pro",
        price: "₹499/mo",
        features: [
          "Unlimited AI Summaries",
          "Advanced Documentation",
          "README Generator",
          "Priority Support",
        ],
        button: "Start Pro",
        highlight: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        features: [
          "Unlimited Usage",
          "Team Collaboration",
          "API Access",
          "Dedicated Support",
        ],
        button: "Contact Us",
        highlight: false,
      },
    ];
  
    return (
      <section className="bg-slate-950 py-24 px-8">
        <div className="max-w-6xl mx-auto">
  
          <h2 className="text-4xl font-bold text-center text-white mb-4">
            Pricing Plans
          </h2>
  
          <p className="text-center text-gray-400 mb-16">
            Choose the perfect plan for your development workflow.
          </p>
  
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-3xl p-8 border transition duration-300 ${
                  plan.highlight
                    ? "border-cyan-400 bg-slate-900 scale-105"
                    : "border-slate-800 bg-slate-900 hover:border-cyan-400"
                }`}
              >
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
  
                <p className="text-cyan-400 text-4xl font-bold mb-8">
                  {plan.price}
                </p>
  
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="text-gray-300">
                      ✅ {feature}
                    </li>
                  ))}
                </ul>
  
                <button
                  className={`w-full py-3 rounded-xl font-semibold ${
                    plan.highlight
                      ? "bg-cyan-500 hover:bg-cyan-600"
                      : "bg-slate-800 hover:bg-slate-700 text-white"
                  }`}
                >
                  {plan.button}
                </button>
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Pricing;