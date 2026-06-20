import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* Cyber Background */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[180px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 blur-[180px] rounded-full"></div>


      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/60 backdrop-blur-xl border-b border-blue-900 z-50">

        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-blue-400">
            🛡 ShieldAI
          </h1>


          <div className="hidden md:flex gap-8 text-gray-300">

            <Link href="/product" className="hover:text-blue-400 transition">
              Product
            </Link>


            <Link href="/security" className="hover:text-blue-400 transition">
              Security
            </Link>


            <Link href="/dashboard" className="hover:text-blue-400 transition">
              Dashboard
            </Link>


            <Link href="/docs" className="hover:text-blue-400 transition">
              Docs
            </Link>

          </div>


          <Link 
            href="/login"
            className="bg-blue-600 px-5 py-2 rounded-xl font-semibold hover:bg-blue-500 shadow-lg shadow-blue-600/50"
          >
            Get Started
          </Link>

        </div>

      </nav>


      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6">

        <p className="text-blue-400 font-semibold mb-4">
          Enterprise AI Security Platform
        </p>


        <h1 className="text-6xl md:text-8xl font-black leading-tight">

          Secure Your
          <span className="text-blue-400">
            {" "}AI Future
          </span>

        </h1>


        <p className="mt-6 max-w-3xl text-xl text-gray-400">

          Prevent sensitive data leaks, detect AI attacks,
          and protect enterprise intelligence using
          next-generation AI security technology.

        </p>


        <div className="mt-10 flex gap-5 flex-wrap justify-center">


          <Link
            href="/login"
            className="bg-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-500 shadow-xl shadow-blue-600/40"
          >
            Start Free Trial
          </Link>


          <Link
            href="/scanner"
            className="border border-gray-500 px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-black transition"
          >
            View Demo
          </Link>


        </div>

      </section>
            {/* Global Security Stats */}
      <section className="relative px-8 pb-24">

        <h2 className="text-center text-4xl font-bold mb-12">
          Global AI Security Intelligence
        </h2>


        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6">


          <div className="bg-zinc-900/80 backdrop-blur-xl p-6 rounded-3xl border border-blue-700 text-center">

            <h3 className="text-4xl font-black text-blue-400">
              1.2B+
            </h3>

            <p className="mt-2 text-gray-400">
              AI Requests Protected
            </p>

          </div>


          <div className="bg-zinc-900/80 backdrop-blur-xl p-6 rounded-3xl border border-purple-700 text-center">

            <h3 className="text-4xl font-black text-purple-400">
              50M+
            </h3>

            <p className="mt-2 text-gray-400">
              Threats Blocked
            </p>

          </div>


          <div className="bg-zinc-900/80 backdrop-blur-xl p-6 rounded-3xl border border-green-700 text-center">

            <h3 className="text-4xl font-black text-green-400">
              500+
            </h3>

            <p className="mt-2 text-gray-400">
              Enterprise Clients
            </p>

          </div>


          <div className="bg-zinc-900/80 backdrop-blur-xl p-6 rounded-3xl border border-red-700 text-center">

            <h3 className="text-4xl font-black text-red-400">
              99.9%
            </h3>

            <p className="mt-2 text-gray-400">
              Detection Accuracy
            </p>

          </div>


        </div>

      </section>


      {/* Command Center */}
      <section className="px-8 pb-32">


        <h2 className="text-center text-5xl font-black mb-16">
          ShieldAI Command Center
        </h2>


        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">


          {/* Security Score */}
          <div className="bg-zinc-900/80 backdrop-blur-xl rounded-3xl border border-blue-700 p-8 shadow-2xl shadow-blue-900/50">


            <p className="text-blue-400 font-bold">
              Security Score
            </p>


            <h3 className="text-7xl font-black mt-4">
              96
              <span className="text-3xl">
                /100
              </span>
            </h3>


            <div className="mt-8 space-y-4">


              <div className="flex justify-between text-gray-300">
                <span>AI Requests</span>
                <span>128,540</span>
              </div>


              <div className="flex justify-between">
                <span className="text-gray-300">
                  Blocked Threats
                </span>

                <span className="text-red-400">
                  324
                </span>

              </div>


              <div className="flex justify-between">

                <span className="text-gray-300">
                  Critical Alerts
                </span>

                <span className="text-yellow-400">
                  12
                </span>

              </div>


              <div className="flex justify-between text-gray-300">

                <span>
                  Protected Users
                </span>

                <span>
                  2,456
                </span>

              </div>


            </div>


          </div>


          {/* Threat Feed */}
          <div className="space-y-6">


            <div className="bg-zinc-900/80 border border-red-700 rounded-3xl p-6">

              <h3 className="text-red-400 font-bold">
                🔴 API Key Exposure
              </h3>


              <p className="mt-2 text-gray-400">

                Status: BLOCKED

              </p>

            </div>


            <div className="bg-zinc-900/80 border border-yellow-700 rounded-3xl p-6">


              <h3 className="text-yellow-400 font-bold">

                🟠 Prompt Injection Attempt

              </h3>


              <p className="mt-2 text-gray-400">

                Status: WARNING

              </p>


            </div>


            <div className="bg-zinc-900/80 border border-green-700 rounded-3xl p-6">


              <h3 className="text-green-400 font-bold">

                🤖 AI Security Assistant

              </h3>


              <p className="mt-3 text-gray-400">

                An API credential was detected in an AI request.
                ShieldAI blocked the request to prevent unauthorized
                access. Rotate the affected credential immediately.

              </p>


            </div>


          </div>


        </div>


      </section>


      {/* Footer */}

      <footer className="border-t border-blue-900 py-8 text-center text-gray-500">

        © 2026 ShieldAI — Protecting the Future of AI.

      </footer>


    </main>

  );

}