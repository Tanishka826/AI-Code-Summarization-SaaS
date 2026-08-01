import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaRobot,
} from "react-icons/fa";

function Register() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {

      const response = await axios.post(
        "https://ai-code-summarization-saas-1.onrender.com/register",
        {
          name,
          email,
          password,
        }
      );

      alert(response.data.message);

      navigate("/login");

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

    <div className="min-h-screen bg-slate-950 text-white flex items-start justify-center px-6 py-12">

      <div className="w-full max-w-6xl grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">

        {/* LEFT SIDE */}

        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-cyan-600 via-blue-700 to-indigo-900 p-12">

<h1 className="text-5xl font-bold leading-tight">
  AI Code
  <br />
  Summarization
  <br />
  SaaS
</h1>

<p className="mt-6 text-lg text-slate-200 leading-8">
  Convert complex source code into clean summaries,
  documentation and README files using AI.
</p>

<div className="mt-10 bg-white/10 rounded-2xl p-5 backdrop-blur">

  <h3 className="font-semibold text-xl">
    Why Join?
  </h3>

  <ul className="mt-4 space-y-3 text-slate-200">

    <li>✅ AI Powered Code Summary</li>

    <li>✅ Auto Documentation</li>

    <li>✅ README Generator</li>

    <li>✅ Fast & Secure</li>

  </ul>

</div>

</div>

{/* RIGHT SIDE */}

<div className="bg-slate-900 p-10">

{/* Logo */}

<div className="flex items-center gap-3 mb-6">

  <FaRobot className="text-4xl text-cyan-400" />

  <span className="text-2xl font-bold">
    AI Docs
  </span>

</div>

<h2 className="text-4xl font-bold mb-1">
  Create Account
</h2>

<p className="text-gray-400 mb-6">
  Join and start generating AI documentation.
</p>

{/* Full Name */}

<div className="relative mb-5">

  <FaUser className="absolute left-4 top-4 text-gray-400" />

  <input
    type="text"
    placeholder="Full Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-full bg-slate-800 rounded-xl py-3 pl-12 pr-4 outline-none border border-slate-700 focus:border-cyan-400"
  />

</div>

{/* Email */}

<div className="relative mb-5">

  <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

  <input
    type="email"
    placeholder="Email Address"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full bg-slate-800 rounded-xl py-3 pl-12 pr-4 outline-none border border-slate-700 focus:border-cyan-400"
  />

</div>

{/* Password */}

<div className="relative mb-5">

  <FaLock className="absolute left-4 top-4 text-gray-400" />

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full bg-slate-800 rounded-xl py-3 pl-12 pr-12 outline-none border border-slate-700 focus:border-cyan-400"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-4 top-4"
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </button>

</div>

          {/* Confirm Password */}

          <div className="relative mb-6">

            <FaLock className="absolute left-4 top-4 text-gray-400" />

            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-slate-800 rounded-xl py-3 pl-12 pr-12 outline-none border border-slate-700 focus:border-cyan-400"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-4 top-4"
            >
              {showConfirmPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

          {/* Terms */}

          <label className="flex items-center gap-3 text-gray-300 mb-6">

            <input
              type="checkbox"
              className="w-4 h-4 accent-cyan-500"
            />

            I agree to the Terms & Conditions

          </label>

          {/* Register Button */}

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-700 disabled:cursor-not-allowed hover:scale-105 transition-all duration-300 py-3 rounded-xl font-semibold text-lg"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="text-center my-6 text-gray-500">
            OR
          </div>

          <p className="text-center text-gray-400">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-cyan-400 hover:text-cyan-300 font-semibold underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

export default Register;