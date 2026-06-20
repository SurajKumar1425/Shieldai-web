"use client";

import { useState } from "react";
import { scanPrompt } from "@/lib/api";

export default function ScannerPage() {

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  async function handleScan() {

    try {
      setLoading(true);
      setError("");

      const response = await scanPrompt({
        text,
        user_id: "employee001",
        company: "ABC_BANK",
        company_type: "BANK"
      });

      setResult(response);

    } catch (err) {

      setError(
        "Failed to connect with ShieldAI backend"
      );

    } finally {

      setLoading(false);

    }
  }


  return (
    <main className="min-h-screen bg-black text-white p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-black text-blue-400">
          🛡️ ShieldAI Scanner
        </h1>


        <p className="text-gray-400 mt-4">
          Test AI prompts against the ShieldAI security engine.
        </p>


        <div className="mt-10">

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Example: My API key is sk-123456"
            className="
              w-full
              h-48
              bg-zinc-900
              border
              border-blue-700
              rounded-3xl
              p-5
              text-lg
              outline-none
            "
          />


          <button
            onClick={handleScan}
            disabled={loading}
            className="
              mt-5
              bg-blue-600
              hover:bg-blue-500
              px-8
              py-4
              rounded-2xl
              font-bold
            "
          >

            {loading
              ? "Scanning..."
              : "Scan Prompt"}

          </button>


        </div>


        {error && (

          <div className="mt-8 bg-red-900 p-5 rounded-2xl">

            ❌ {error}

          </div>

        )}


        {result && (

          <div className="mt-8 bg-zinc-900 border border-green-700 p-6 rounded-3xl">

            <h2 className="text-3xl font-bold text-green-400">

              Scan Result

            </h2>


            <pre className="mt-5 text-gray-300 overflow-auto">

              {JSON.stringify(
                result,
                null,
                2
              )}

            </pre>

          </div>

        )}

      </div>

    </main>
  );
}