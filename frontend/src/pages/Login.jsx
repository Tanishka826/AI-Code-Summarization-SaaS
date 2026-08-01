import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    if (!email || !password) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {

      const response = await axios.post(
        "https://ai-code-summarization-saas-1.onrender.com/login",
        {
          email,
          password,
        }
      );
      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );
      
      alert(response.data.message);
      
      navigate("/dashboard");

    } catch (error) {

      console.error(error);

      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert(error.message);
      }

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="bg-slate-900 p-10 rounded-3xl w-full max-w-md border border-slate-800">

        <h1 className="text-4xl font-bold text-center text-cyan-400 mb-8">
          Welcome Back 👋
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 rounded-xl bg-slate-800 text-white mb-5 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 rounded-xl bg-slate-800 text-white mb-6 outline-none"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-700 disabled:cursor-not-allowed py-4 rounded-xl font-semibold"
        >
          {loading ? "Logging In..." : "Login"}
        </button>

        <p className="text-gray-400 text-center mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-cyan-400 hover:text-cyan-300 font-semibold"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;