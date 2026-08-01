import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";

function Dashboard() {

const currentUser = JSON.parse(localStorage.getItem("user"));
console.log(currentUser);
const navigate = useNavigate();

  // ==========================
  // STATES
  // ==========================

  const [file, setFile] = useState(null);

  const [summary, setSummary] = useState("");
  const [documentation, setDocumentation] = useState("");
  const [readme, setReadme] = useState("");

  const [output, setOutput] = useState("");

  const [summaryLoading, setSummaryLoading] = useState(false);
  const [docsLoading, setDocsLoading] = useState(false);
  const [readmeLoading, setReadmeLoading] = useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {

  const loggedUser = JSON.parse(
    localStorage.getItem("user")
  );

  if (!loggedUser) {

    window.location.href = "/login";

    return;

  }

  setUser(loggedUser);

  }, []);


  // ==========================
  // SUMMARY
  // ==========================

  const generateSummary = async () => {

    if (!file) {
      alert("Please select a code file first.");
      return;
    }

    setSummaryLoading(true);

    try {

      const code = await file.text();

      const response = await axios.post(
        "https://ai-code-summarization-saas-1.onrender.com/summarize",
        {
          code: code,
        }
      );

      setSummary(response.data.summary);
      setOutput(response.data.summary);

      await axios.post("https://ai-code-summarization-saas-1.onrender.com/save-history", {
        user_id: currentUser.id,
        filename: file.name,
        language: file.name.split(".").pop(),
        summary: response.data.summary,
      });

    } catch (error) {

      console.error(error);

      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert(error.message);
      }

    } finally {

      setSummaryLoading(false);

    }

  };

    // ==========================
  // DOCUMENTATION
  // ==========================

  const generateDocumentation = async () => {

    if (!file) {
      alert("Please select a code file first.");
      return;
    }

    setDocsLoading(true);

    try {

      const code = await file.text();

      const response = await axios.post(
        "https://ai-code-summarization-saas-1.onrender.com/documentation",
        {
          code: code,
        }
      );

      setDocumentation(response.data.documentation);
      setOutput(response.data.documentation);

    } catch (error) {

      console.error(error);

      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert(error.message);
      }

    } finally {

      setDocsLoading(false);

    }

  };


  // ==========================
  // README
  // ==========================

  const generateReadme = async () => {

    if (!file) {
      alert("Please select a code file first.");
      return;
    }

    setReadmeLoading(true);

    try {

      const code = await file.text();

      const response = await axios.post(
        "https://ai-code-summarization-saas-1.onrender.com/readme",
        {
          code: code,
        }
      );

      setReadme(response.data.readme);
      setOutput(response.data.readme);

    } catch (error) {

      console.error(error);

      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert(error.message);
      }

    } finally {

      setReadmeLoading(false);

    }

  };


  // ==========================
  // DOWNLOAD
  // ==========================

  const downloadFile = (content, filename) => {

    if (!content) {
      alert("Nothing to download.");
      return;
    }

    const blob = new Blob([content], {
      type: "text/plain",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = filename;

    a.click();

    window.URL.revokeObjectURL(url);

  };
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
  
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6">
  
        <h1 className="text-3xl font-bold text-cyan-400 mb-10">
          CodeSaaS 🚀
        </h1>
  
        <nav className="space-y-5">
  
          <button className="w-full text-left p-4 rounded-xl bg-cyan-500">
            Dashboard
          </button>
  
          <button className="w-full text-left p-4 rounded-xl hover:bg-slate-800 transition">
            AI Summary
          </button>
  
          <button className="w-full text-left p-4 rounded-xl hover:bg-slate-800 transition">
            Documentation
          </button>
  
          <button className="w-full text-left p-4 rounded-xl hover:bg-slate-800 transition">
            README Generator
          </button>
  
          <button
  onClick={() => navigate("/history")}
  className="w-full text-left p-4 rounded-xl hover:bg-slate-800 transition"
>
  History
</button>
        </nav>
  
      </aside>
  
      {/* Main */}
  
      <main className="flex-1 p-10">
  
        <div className="flex justify-between items-center mb-10">
  
          <div>
  
            <h2 className="text-4xl font-bold">
              Dashboard
            </h2>

            <p className="text-gray-400 mt-2">
            Welcome, <span className="text-cyan-400 font-semibold">
            {currentUser?.name}
           </span> 👋
           </p>
  
            <p className="text-gray-400 mt-2">
              AI Code Summarization & Documentation
            </p>
  
          </div>
  
          <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/login");
          }}
          className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl"
         >
           Logout
         </button>
  
        </div>
          
  
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">
     
        <h3 className="text-3xl font-bold text-cyan-400 mb-3">
  Welcome 👋
</h3>

<p className="text-gray-300 text-lg leading-8">
  Upload your source code and let AI generate
  <span className="text-cyan-400 font-semibold">
    {" "}Summaries
  </span>,
  <span className="text-indigo-400 font-semibold">
    {" "}Documentation
  </span>,
  and a
  <span className="text-emerald-400 font-semibold">
    {" "}Professional README
  </span>
  in seconds.
</p>

<div className="flex gap-4 mt-6 flex-wrap">

  <div className="bg-slate-800 px-4 py-2 rounded-xl">
    ⚡ Fast
  </div>

  <div className="bg-slate-800 px-4 py-2 rounded-xl">
    🤖 AI Powered
  </div>

  <div className="bg-slate-800 px-4 py-2 rounded-xl">
    📄 Auto Documentation
  </div>

</div> 
  
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8 mb-8">

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
    <p className="text-gray-400 text-sm">Files Uploaded</p>
    <h2 className="text-3xl font-bold text-cyan-400 mt-2">
      {file ? 1 : 0}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
    <p className="text-gray-400 text-sm">Summary</p>
    <h2 className="text-3xl font-bold text-indigo-400 mt-2">
      {summary ? 1 : 0}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
    <p className="text-gray-400 text-sm">Documentation</p>
    <h2 className="text-3xl font-bold text-emerald-400 mt-2">
      {documentation ? 1 : 0}
    </h2>
  </div>

  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
    <p className="text-gray-400 text-sm">README</p>
    <h2 className="text-3xl font-bold text-yellow-400 mt-2">
      {readme ? 1 : 0}
    </h2>
  </div>

</div>
  
        <div className="grid lg:grid-cols-2 gap-8 mt-8">
  
          {/* Upload */}
  
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
  
            <h3 className="text-2xl font-bold mb-6">
              Upload Source Code
            </h3>
  
            <div className="border-2 border-dashed border-slate-700 rounded-2xl p-10 text-center">
  
            <div className="text-6xl mb-5">
  📂
</div>

<p className="text-2xl font-semibold text-white">
  Drag & Drop Source Code
</p>

<p className="text-gray-400 mt-3">
  or click below to browse your computer
</p>

<div className="mt-4 inline-block bg-slate-800 px-4 py-2 rounded-full text-sm text-cyan-400">
  Python • Java • C++ • JavaScript • TypeScript
</div>
  
              <input
                type="file"
                className="block mx-auto text-white"
                onChange={(e) => setFile(e.target.files[0])}
              />

{file && (
  <div className="mt-5 bg-slate-800 rounded-xl p-3 text-center">
    <span className="text-cyan-400 font-semibold">
      📄 {file.name}
    </span>
  </div>
)}
  
            </div>
  
            <div className="mt-6">
  
              <label className="block mb-3">
                Programming Language
              </label>
  
              <select className="w-full bg-slate-800 rounded-xl p-4">
  
                <option>Python</option>
                <option>Java</option>
                <option>C++</option>
                <option>JavaScript</option>
                <option>TypeScript</option>
  
              </select>
  
            </div>
  
            <div className="grid gap-4 mt-6">
  
              <button
                onClick={generateSummary}
                className="bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl font-semibold"
              >
                {summaryLoading ? "⏳ Generating Summary..." : "📝 Generate Summary"}
              </button>
  
              <button
                onClick={generateDocumentation}
                className="bg-indigo-500 hover:bg-indigo-600 py-4 rounded-xl font-semibold"
              >
                {docsLoading ? "⏳ Generating Documentation..." : "📚 Generate Documentation"}
              </button>
  
              <button
                onClick={generateReadme}
                className="bg-emerald-500 hover:bg-emerald-600 py-4 rounded-xl font-semibold"
              >
                {readmeLoading ? "⏳ Generating README..." : "📄 Generate README"}
              </button>
  
            </div>
  
          </div>
                  {/* AI Output */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

<div className="flex justify-between items-center mb-6">

<div>
  <h3 className="text-2xl font-bold text-cyan-400">
    🤖 AI Generated Output
  </h3>

  <p className="text-gray-400 mt-1">
    Summary, Documentation and README will appear here.
  </p>
</div>

  <button
    onClick={() => {
      if (!output) {
        alert("Nothing to copy.");
        return;
      }

      navigator.clipboard.writeText(output);
      alert("Copied Successfully!");
    }}
    className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl font-semibold transition"
  >
  📋 Copy Output
  </button>

</div>

{output ? (

<textarea
  rows={20}
  value={output}
  readOnly
  className="w-full bg-slate-950 border border-cyan-900 rounded-2xl p-5 resize-none outline-none text-gray-300 leading-7"
/>

) : (

<div className="h-[420px] flex flex-col justify-center items-center bg-slate-950 border border-slate-700 rounded-2xl">

  <div className="text-6xl mb-5">
    🤖
  </div>

  <h3 className="text-2xl font-semibold text-white">
    AI Output Preview
  </h3>

  <p className="text-gray-400 mt-3 text-center max-w-md">
    Upload your source code and click any Generate button.
    Your AI-generated Summary, Documentation or README
    will appear here.
  </p>

</div>

)}

<div className="grid grid-cols-3 gap-4 mt-6">

  <button
    onClick={() => downloadFile(summary, "Summary.txt")}
    className="bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl"
  >
    Download Summary
  </button>

  <button
    onClick={() => downloadFile(documentation, "Documentation.md")}
    className="bg-indigo-500 hover:bg-indigo-600 py-3 rounded-xl"
  >
    Download Docs
  </button>

  <button
    onClick={() => downloadFile(readme, "README.md")}
    className="bg-emerald-500 hover:bg-emerald-600 py-3 rounded-xl"
  >
    Download README
  </button>

</div>

</div>

</div>

<footer className="mt-16 border-t border-slate-800 pt-8 text-center text-gray-500">

  <p className="font-semibold text-gray-300">
    AI Code Summarization & Documentation System
  </p>

  <p className="mt-2">
    Built with React • Flask • Groq Llama 3.3 • SQLite
  </p>

</footer>

</main>

</div>
);

}

export default Dashboard;
