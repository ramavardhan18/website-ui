import { useState } from "react";

import API from "../api/axios";

import Navbar from "../components/Navbar";

function Contact() {

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    company: "",
    service_required: "",
    project_description: "",
    budget: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/api/leads/",
        formData
      );

      alert("Lead Submitted Successfully");

      setFormData({
        full_name: "",
        email: "",
        phone: "",
        company: "",
        service_required: "",
        project_description: "",
        budget: ""
      });

    } catch (error) {

      console.log(error);

      alert("Failed To Submit Lead");
    }
  };

  return (

    <div className="min-h-screen bg-[#0B1120] text-white">

      <Navbar />

      <div className="max-w-3xl mx-auto py-20 px-8">

        <h1 className="text-5xl font-bold text-center mb-14">
          Contact Us
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-[#111827] p-10 rounded-2xl border border-gray-800"
        >

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              name="full_name"
              placeholder="Full Name"
              value={formData.full_name}
              onChange={handleChange}
              className="p-4 rounded-lg bg-[#1F2937] border border-gray-700"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="p-4 rounded-lg bg-[#1F2937] border border-gray-700"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="p-4 rounded-lg bg-[#1F2937] border border-gray-700"
            />

            <input
              type="text"
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={handleChange}
              className="p-4 rounded-lg bg-[#1F2937] border border-gray-700"
            />

          </div>

          <input
            type="text"
            name="service_required"
            placeholder="Required Service"
            value={formData.service_required}
            onChange={handleChange}
            className="w-full p-4 rounded-lg bg-[#1F2937] border border-gray-700 mt-6"
          />

          <textarea
            name="project_description"
            placeholder="Project Description"
            value={formData.project_description}
            onChange={handleChange}
            rows="6"
            className="w-full p-4 rounded-lg bg-[#1F2937] border border-gray-700 mt-6"
          ></textarea>

          <input
            type="text"
            name="budget"
            placeholder="Project Budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full p-4 rounded-lg bg-[#1F2937] border border-gray-700 mt-6"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl mt-8 text-lg font-semibold"
          >
            Submit Inquiry
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;