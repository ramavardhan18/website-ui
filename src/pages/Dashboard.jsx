import { useEffect, useState } from "react";

import API from "../api/axios";

import Navbar from "../components/Navbar";

function Dashboard() {

  const [servicesCount, setServicesCount] = useState(0);

  const [leadsCount, setLeadsCount] = useState(0);

  useEffect(() => {

    fetchDashboardData();

  }, []);

  const fetchDashboardData = async () => {

    try {

      const servicesResponse = await API.get(
        "/api/services/"
      );

      const leadsResponse = await API.get(
        "/api/leads/"
      );

      setServicesCount(
        servicesResponse.data.length
      );

      setLeadsCount(
        leadsResponse.data.length
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-[#0B1120] text-white">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 py-16">

        <h1 className="text-5xl font-bold mb-12">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-[#111827] p-8 rounded-2xl border border-gray-800">

            <h2 className="text-gray-400 mb-3">
              Total Services
            </h2>

            <p className="text-4xl font-bold text-blue-500">
              {servicesCount}
            </p>

          </div>

          <div className="bg-[#111827] p-8 rounded-2xl border border-gray-800">

            <h2 className="text-gray-400 mb-3">
              Total Leads
            </h2>

            <p className="text-4xl font-bold text-green-500">
              {leadsCount}
            </p>

          </div>

          <div className="bg-[#111827] p-8 rounded-2xl border border-gray-800">

            <h2 className="text-gray-400 mb-3">
              Active Clients
            </h2>

            <p className="text-4xl font-bold text-purple-500">
              {leadsCount}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;