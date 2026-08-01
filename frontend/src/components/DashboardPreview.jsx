function DashboardPreview() {
    return (
      <section className="bg-slate-900 py-24 px-8">
        <div className="max-w-6xl mx-auto">
  
          <h2 className="text-4xl font-bold text-center text-white mb-5">
            AI Dashboard Preview
          </h2>
  
          <p className="text-center text-gray-400 mb-16">
            Upload your source code and let AI generate summaries,
            documentation and README files in seconds.
          </p>
  
          <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
  
            {/* Header */}
            <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
  
            {/* Content */}
            <div className="grid md:grid-cols-2">
  
              {/* Code Panel */}
              <div className="p-8 border-r border-slate-800">
                <h3 className="text-xl font-semibold text-cyan-400 mb-5">
                  Source Code
                </h3>
  
                <div className="bg-slate-900 rounded-xl p-5 text-gray-300 font-mono text-sm leading-7">
  {`def greet(name):
      print("Hello", name)
  
  greet("Tanishka")`}
                </div>
              </div>
  
              {/* Output Panel */}
              <div className="p-8">
                <h3 className="text-xl font-semibold text-cyan-400 mb-5">
                  AI Summary
                </h3>
  
                <div className="bg-slate-900 rounded-xl p-5 text-gray-300 leading-8">
                  <p>
                    ✅ This function accepts a person's name and prints
                    a greeting message.
                  </p>
  
                  <br />
  
                  <p>
                    📄 Documentation generated successfully.
                  </p>
  
                  <br />
  
                  <p>
                    🚀 README generated successfully.
                  </p>
                </div>
              </div>
  
            </div>
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default DashboardPreview;