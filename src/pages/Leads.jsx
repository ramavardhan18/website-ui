import { useEffect, useState } from "react";

import API from "../api/axios";

import Navbar from "../components/Navbar";

function Leads() {

  const [leads, setLeads] = useState([]);

  useEffect(() => {

    fetchLeads();

  }, []);

  const fetchLeads = async () => {

    try {

      const response = await API.get(
        "/api/leads/"
      );

      setLeads(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const deleteLead = async (id) => {

    try {

      await API.delete(
        `/api/leads/${id}`
      );

      fetchLeads();

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-[#0B1120] text-white">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 py-16">

        <h1 className="text-5xl font-bold mb-12">
          Client Leads
        </h1>

        <div className="overflow-x-auto">

          <table className="w-full bg-[#111827] rounded-2xl overflow-hidden">

            <thead className="bg-[#1F2937]">

              <tr>

                <th className="p-5 text-left">
                  Name
                </th>

                <th className="p-5 text-left">
                  Email
                </th>

                <th className="p-5 text-left">
                  Company
                </th>

                <th className="p-5 text-left">
                  Service
                </th>

                <th className="p-5 text-left">
                  Budget
                </th>

                <th className="p-5 text-left">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {leads.map((lead) => (

                <tr
                  key={lead.id}
                  className="border-t border-gray-800"
                >

                  <td className="p-5">
                    {lead.full_name}
                  </td>

                  <td className="p-5">
                    {lead.email}
                  </td>

                  <td className="p-5">
                    {lead.company}
                  </td>

                  <td className="p-5">
                    {lead.service_required}
                  </td>

                  <td className="p-5">
                    {lead.budget}
                  </td>

                  <td className="p-5">

                    <button
                      onClick={() => deleteLead(lead.id)}
                      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Leads;