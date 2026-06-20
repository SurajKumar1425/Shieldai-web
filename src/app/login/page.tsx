"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  async function handleLogin() {

    setLoading(true);
    setError("");

    try {

      const response = await loginUser(
        email,
        password
      );


      // Save JWT Token
      localStorage.setItem(
        "shieldai_token",
        response.access_token
      );


      // Redirect to Dashboard
      router.push("/dashboard");

    } catch {

      setError(
        "Invalid email or password"
      );

    } finally {

      setLoading(false);

    }

  }


  return (

    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">


      <div className="w-full max-w-md bg-zinc-900 border border-blue-700 rounded-3xl p-10 shadow-2xl">


        {/* Logo */}

        <div className="text-center">

          <h1 className="text-4xl font-black text-blue-400">

            🛡 ShieldAI

          </h1>


          <p className="text-gray-400 mt-3">

            Enterprise Security Portal

          </p>

        </div>


        {/* Login Form */}

        <div className="mt-10 space-y-5">


          <div>

            <label className="block mb-2 text-gray-300">

              Company Email

            </label>


            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="admin@abc_bank.com"
              className="
                w-full
                bg-black
                border
                border-gray-700
                rounded-xl
                p-4
                text-white
                outline-none
                focus:border-blue-500
              "
            />

          </div>


          <div>

            <label className="block mb-2 text-gray-300">

              Password

            </label>


            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter password"
              className="
                w-full
                bg-black
                border
                border-gray-700
                rounded-xl
                p-4
                text-white
                outline-none
                focus:border-blue-500
              "
            />

          </div>


          {error && (

            <p className="text-red-400">

              {error}

            </p>

          )}


          <button
            onClick={handleLogin}
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-500
              rounded-xl
              p-4
              font-bold
              transition
            "
          >

            {loading
              ? "Accessing ShieldAI..."
              : "Access ShieldAI"}

          </button>


          <div className="text-center text-gray-500 text-sm">

            Protected by Zero Trust AI Security

          </div>


        </div>


      </div>


    </main>

  );

}