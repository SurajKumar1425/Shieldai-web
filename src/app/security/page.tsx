export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero */}
      <section className="text-center py-28 px-6">

        <p className="text-red-400 font-semibold text-lg">
          Enterprise AI Protection
        </p>

        <h1 className="text-6xl font-black mt-4">
          Zero Trust AI Security
        </h1>

        <p className="max-w-3xl mx-auto mt-6 text-xl text-gray-400">
          Secure every AI interaction with advanced threat detection,
          encryption, data loss prevention, and real-time monitoring.
        </p>

      </section>


      {/* Security Layers */}
      <section className="px-8 pb-24">

        <h2 className="text-center text-4xl font-bold mb-12">
          Multi-Layer AI Defense
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">


          <div className="bg-zinc-900 border border-red-700 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-red-400">
              🛡️ DLP Protection
            </h3>

            <p className="mt-4 text-gray-400">
              Detects passwords, API keys, PAN numbers,
              credit cards and sensitive information before AI exposure.
            </p>

          </div>


          <div className="bg-zinc-900 border border-blue-700 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-blue-400">
              🤖 Prompt Attack Defense
            </h3>

            <p className="mt-4 text-gray-400">
              Blocks malicious prompt injections,
              jailbreak attempts, and AI manipulation attacks.
            </p>

          </div>


          <div className="bg-zinc-900 border border-green-700 rounded-3xl p-8">

            <h3 className="text-2xl font-bold text-green-400">
              📊 Risk Intelligence
            </h3>

            <p className="mt-4 text-gray-400">
              Uses AI-powered scoring to classify threats
              and prioritize security incidents.
            </p>

          </div>


        </div>

      </section>


      {/* Encryption Section */}
      <section className="px-8 pb-24">

        <h2 className="text-center text-4xl font-bold mb-12">
          Enterprise Security Standards
        </h2>


        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">


          <div className="bg-zinc-900 border border-purple-700 rounded-3xl p-8">
            🔐 End-to-End Encryption
          </div>


          <div className="bg-zinc-900 border border-blue-700 rounded-3xl p-8">
            🗄️ Secure Data Storage
          </div>


          <div className="bg-zinc-900 border border-green-700 rounded-3xl p-8">
            ⚡ Real-Time Monitoring
          </div>


          <div className="bg-zinc-900 border border-yellow-700 rounded-3xl p-8">
            🚨 Automated Incident Response
          </div>


        </div>

      </section>


      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">

        © 2026 ShieldAI Security Division

      </footer>


    </main>
  );
}