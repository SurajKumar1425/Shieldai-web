export default function DocsPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Header */}
      <section className="text-center py-20 px-6">

        <p className="text-blue-400 font-bold">
          ShieldAI Documentation
        </p>

        <h1 className="text-6xl font-black mt-4">
          Developer API Documentation
        </h1>

        <p className="max-w-3xl mx-auto mt-6 text-xl text-gray-400">
          Integrate ShieldAI into your applications to secure AI prompts,
          detect sensitive data, and prevent AI security risks.
        </p>

      </section>


      {/* API Endpoint */}
      <section className="px-8 pb-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          API Endpoint
        </h2>

        <div className="max-w-5xl mx-auto bg-zinc-900 border border-blue-700 rounded-3xl p-8">

          <p className="text-green-400 font-mono">
            POST /api/v1/scan
          </p>

          <p className="mt-4 text-gray-400">
            Send AI prompts to ShieldAI for security analysis.
          </p>

        </div>

      </section>


      {/* Example Request */}
      <section className="px-8 pb-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          Example Request
        </h2>

        <div className="max-w-5xl mx-auto bg-zinc-900 rounded-3xl border border-purple-700 p-8">

          <pre className="text-gray-300 overflow-auto">
{`{
  "text": "My API key is sk-xxxx",
  "user_id": "employee001",
  "company": "ABC_BANK",
  "company_type": "BANK"
}`}
          </pre>

        </div>

      </section>


      {/* Security Response */}
      <section className="px-8 pb-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          ShieldAI Response
        </h2>

        <div className="max-w-5xl mx-auto bg-zinc-900 rounded-3xl border border-red-700 p-8">

          <pre className="text-gray-300 overflow-auto">
{`{
  "risk_level": "CRITICAL",
  "action": "BLOCK",
  "detections": [
    "API_KEY"
  ]
}`}
          </pre>

        </div>

      </section>


      {/* Features */}
      <section className="px-8 pb-24">

        <h2 className="text-4xl font-bold text-center mb-12">
          SDK Features
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">


          <div className="bg-zinc-900 p-8 rounded-3xl border border-blue-700">
            🔐 DLP Detection Engine
          </div>


          <div className="bg-zinc-900 p-8 rounded-3xl border border-green-700">
            ⚡ Real-Time Security Scanning
          </div>


          <div className="bg-zinc-900 p-8 rounded-3xl border border-yellow-700">
            📊 Risk Scoring System
          </div>


          <div className="bg-zinc-900 p-8 rounded-3xl border border-purple-700">
            🚨 Automated Security Alerts
          </div>


        </div>

      </section>


      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">

        © 2026 ShieldAI Developer Platform

      </footer>

    </main>
  );
}