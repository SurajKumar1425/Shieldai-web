export default function ProductPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <section className="text-center py-28 px-6">

        <p className="text-blue-400 font-semibold text-lg">
          ShieldAI Platform
        </p>

        <h1 className="text-6xl font-black mt-5">
          The AI Security Gateway
        </h1>

        <p className="max-w-3xl mx-auto mt-6 text-xl text-gray-400">
          ShieldAI protects enterprises from AI data leaks, 
          prompt injection attacks, and unauthorized AI access 
          using an advanced security layer.
        </p>

      </section>


      {/* How it Works */}
      <section className="px-8 pb-24">

        <h2 className="text-center text-4xl font-bold mb-12">
          How ShieldAI Works
        </h2>


        <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto">


          <div className="bg-zinc-900 border border-blue-700 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-blue-400">
              1. AI Request
            </h3>

            <p className="mt-4 text-gray-400">
              Employees send prompts to ChatGPT, Gemini,
              Claude or private AI models.
            </p>

          </div>


          <div className="bg-zinc-900 border border-purple-700 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-purple-400">
              2. DLP Scan
            </h3>

            <p className="mt-4 text-gray-400">
              ShieldAI detects API keys, PAN numbers,
              passwords, emails and confidential data.
            </p>

          </div>


          <div className="bg-zinc-900 border border-green-700 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-green-400">
              3. Risk Analysis
            </h3>

            <p className="mt-4 text-gray-400">
              AI analyzes risk level, user behavior,
              and company security policies.
            </p>

          </div>


          <div className="bg-zinc-900 border border-red-700 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-red-400">
              4. Protection
            </h3>

            <p className="mt-4 text-gray-400">
              Dangerous requests are blocked and 
              security teams receive real-time alerts.
            </p>

          </div>


        </div>

      </section>


      {/* Core Technologies */}
      <section className="px-8 pb-32">

        <h2 className="text-center text-4xl font-bold mb-12">
          Core Security Technologies
        </h2>


        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">


          <div className="bg-zinc-900 rounded-3xl border border-blue-700 p-8">
            🔐 Data Loss Prevention (DLP) Engine
          </div>


          <div className="bg-zinc-900 rounded-3xl border border-purple-700 p-8">
            🤖 AI Threat Detection Engine
          </div>


          <div className="bg-zinc-900 rounded-3xl border border-green-700 p-8">
            📊 Dynamic Risk Scoring System
          </div>


          <div className="bg-zinc-900 rounded-3xl border border-red-700 p-8">
            🚨 Real-Time Alert & Monitoring
          </div>


        </div>

      </section>


      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">

        © 2026 ShieldAI • Enterprise AI Security Platform

      </footer>


    </main>
  );
}