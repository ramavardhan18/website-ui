import { useEffect, useState } from "react";

import API from "../api/axios";

import Navbar from "../components/Navbar";

function ManageServices() {

  const [services, setServices] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: ""
  });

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

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId) {

        await API.put(
          `/api/services/${editingId}`,
          formData
        );

        setEditingId(null);

      } else {

        await API.post(
          "/api/services/",
          formData
        );
      }

      fetchServices();

      setFormData({
        title: "",
        description: ""
      });

    } catch (error) {

      console.log(error);
    }
  };

  const deleteService = async (id) => {

    try {

      await API.delete(
        `/api/services/${id}`
      );

      fetchServices();

    } catch (error) {

      console.log(error);
    }
  };

  const editService = (service) => {

    setFormData({
      title: service.title,
      description: service.description
    });

    setEditingId(service.id);
  };

  return (

    <div className="min-h-screen bg-[#0B1120] text-white">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 py-16">

        <h1 className="text-5xl font-bold mb-12">
          Manage Services
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-[#111827] p-8 rounded-2xl border border-gray-800 mb-12"
        >

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              name="title"
              placeholder="Service Title"
              value={formData.title}
              onChange={handleChange}
              className="p-4 rounded-lg bg-[#1F2937] border border-gray-700"
            />

            <input
              type="text"
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="p-4 rounded-lg bg-[#1F2937] border border-gray-700"
            />

          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl mt-6"
          >
            {editingId ? "Update Service" : "Add Service"}
          </button>

        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service) => (

            <div
              key={service.id}
              className="bg-[#111827] p-8 rounded-2xl border border-gray-800"
            >

              <h2 className="text-2xl font-bold text-blue-500 mb-4">
                {service.title}
              </h2>

              <p className="text-gray-400 mb-6">
                {service.description}
              </p>

              <div className="flex">

                <button
                  onClick={() => editService(service)}
                  className="bg-yellow-500 hover:bg-yellow-600 px-5 py-3 rounded-lg mr-4"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteService(service.id)}
                  className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default ManageServices;