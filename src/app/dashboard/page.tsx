"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getDashboardData } from "@/lib/api";


export default function DashboardPage() {

  const router = useRouter();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  async function loadDashboard() {

    const token =
      localStorage.getItem(
        "shieldai_token"
      );


    if (!token) {

      router.push("/login");

      return;

    }


    try {

      const response =
        await getDashboardData(token);


      setData(response);


    } catch (err) {

      localStorage.removeItem(
        "shieldai_token"
      );


      router.push("/login");


    } finally {

      setLoading(false);

    }

  }


  useEffect(() => {

    loadDashboard();

  }, []);
    if (loading) {

    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">

        <h1 className="text-3xl font-bold">
          Loading ShieldAI Dashboard...
        </h1>

      </main>
    );

  }


  if (error) {

    return (
      <main className="min-h-screen bg-black text-red-400 flex items-center justify-center">

        <h1 className="text-2xl">
          {error}
        </h1>

      </main>
    );

  }


  return (

    <main className="min-h-screen bg-black text-white flex">


      {/* Sidebar */}

      <aside className="w-64 bg-zinc-950 border-r border-blue-900 p-6">


        <h1 className="text-3xl font-black text-blue-400 mb-10">

          🛡 ShieldAI

        </h1>


        <nav className="space-y-3">


          <div className="bg-blue-600 rounded-xl p-3">

            🏠 Overview

          </div>


          <div className="p-3 text-gray-400">

            🚨 Incidents

          </div>


          <div className="p-3 text-gray-400">

            👥 Users

          </div>


          <div className="p-3 text-gray-400">

            ⚙ Settings

          </div>


          <button
            onClick={() => {

              localStorage.removeItem(
                "shieldai_token"
              );

              router.push("/login");

            }}
            className="w-full text-left p-3 text-red-400 hover:bg-red-950 rounded-xl"
          >

            🚪 Logout

          </button>


        </nav>

      </aside>


      {/* Main Dashboard */}

      <section className="flex-1 p-10">


        {/* Header */}

        <div>

          <p className="text-green-400 font-bold">

            🟢 {data.analytics.system_status}

          </p>


          <h1 className="text-5xl font-black mt-3">

            ShieldAI Live Security Dashboard

          </h1>


          <p className="text-gray-400 mt-4">

            Real-time enterprise AI protection analytics

          </p>

        </div>


        {/* User Information */}

        <div className="mt-8 bg-zinc-900 border border-blue-700 rounded-3xl p-6">


          <h2 className="text-2xl font-bold text-blue-400">

            👤 Administrator

          </h2>


          <div className="mt-4 space-y-2">

            <p>
              Email: {data.user.email}
            </p>

            <p>
              Role: {data.user.role}
            </p>

            <p>
              Company: {data.user.company}
            </p>

          </div>

        </div>


        {/* Analytics Cards */}

        <div className="grid md:grid-cols-3 gap-6 mt-8">


          <div className="bg-zinc-900 border border-red-700 rounded-3xl p-6">

            <h2 className="text-5xl font-black text-red-400">

              {data.analytics.total_incidents}

            </h2>

            <p className="text-gray-400 mt-3">

              Total Incidents

            </p>

          </div>


          <div className="bg-zinc-900 border border-yellow-700 rounded-3xl p-6">

            <h2 className="text-5xl font-black text-yellow-400">

              {data.analytics.critical_alerts}

            </h2>

            <p className="text-gray-400 mt-3">

              Critical Alerts

            </p>

          </div>


          <div className="bg-zinc-900 border border-green-700 rounded-3xl p-6">

            <h2 className="text-3xl font-black text-green-400">

              {data.analytics.system_status}

            </h2>

            <p className="text-gray-400 mt-3">

              System Status

            </p>

          </div>


        </div>


        {/* AI Security Assistant */}

        <div className="mt-10 bg-gradient-to-r from-blue-900 to-purple-900 rounded-3xl p-8">


          <h2 className="text-3xl font-bold">

            🤖 ShieldAI AI Security Analyst

          </h2>


          <p className="mt-4 text-gray-200">

            Current security posture is {" "}
            {data.analytics.system_status}.
            The system has recorded {" "}
            {data.analytics.total_incidents}
            security incidents.

            Continue monitoring enterprise AI activity
            and enforce zero-trust security policies.

          </p>


        </div>


      </section>


    </main>

  );

}