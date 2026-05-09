import { useEffect, useState } from "react";

import API from "../api/axios";

import Navbar from "../components/Navbar";

function Services() {

  const [services, setServices] = useState([]);

  useEffect(() => {

    fetchServices();

  }, []);

  const fetchServices = async () => {

    try {

      const response = await API.get(
        "/api/services/"
      );

      setServices(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="min-h-screen bg-[#0B1120] text-white">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 py-20">

        <h1 className="text-5xl font-bold mb-16 text-center">
          Our Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {services.map((service) => (

            <div
              key={service.id}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition"
            >

              <h2 className="text-2xl font-bold mb-4 text-blue-500">
                {service.title}
              </h2>

              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Services;