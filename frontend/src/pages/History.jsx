import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function History() {

  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const [history, setHistory] = useState([]);

  useEffect(() => {

    if (!currentUser) {
      navigate("/login");
      return;
    }

    loadHistory();

  }, []);

  const loadHistory = async () => {

    try {

      const res = await axios.get(
        `https://ai-code-summarization-saas-1.onrender.com/history/${currentUser.id}`
      );

      setHistory(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 text-white p-10">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-cyan-400">
          History
        </h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl"
        >
          Back to Dashboard
        </button>

      </div>

      {history.length === 0 ? (

        <div className="bg-slate-900 rounded-2xl p-8 text-center">

          <h2 className="text-2xl">
            No History Found
          </h2>

        </div>

      ) : (

        history.map((item) => (

          <div
            key={item.id}
            className="bg-slate-900 rounded-2xl p-6 mb-6"
          >

            <h2 className="text-2xl font-bold">
              {item.filename}
            </h2>

            <p className="text-cyan-400 mt-2">
              {item.language}
            </p>

            <p className="text-gray-500 mt-1">
              {item.created_at}
            </p>

            <div className="mt-5 bg-slate-950 border border-slate-700 rounded-xl p-4 whitespace-pre-wrap max-h-80 overflow-y-auto">
  {item.summary}
</div>

          </div>

        ))

      )}

    </div>

  );

}

export default History;