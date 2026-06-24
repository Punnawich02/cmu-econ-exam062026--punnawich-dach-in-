"use client";

import React, { useState } from "react";
import axios from "axios";

export default function Home() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [responsiblePerson, setResponsiblePerson] = useState("");
  const [serviceYear, setServiceYear] = useState("");
  const [serviceDate, setServiceDate] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    try {
      await axios.post("/api/academic", {
        title,
        description,
        responsiblePerson,
        serviceYear,
        serviceDate,
        serviceCategory,
        status,
      });
      // Successful go to academic-services page
      window.location.href = "/academic-services";
    } catch (error) {
      console.error("Error creating academic service:", error);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white font-sans text-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white  sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          {/* Title */}
          <div className="flex flex-row items-center gap-6 text-center sm:items-start sm:text-left">
            <h1>สร้างกิจกรรมบริการวิชาการ</h1>
          </div>
          {/* Search and Filter Section */}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label htmlFor="title">Title:</label>
            <input
              type="text"
              id="title"
              name="title"
              required
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* More than 100 characters */}
            <label htmlFor="description">Description:</label>
            <input
              type="text"
              id="description"
              name="description"
              required
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <label htmlFor="responsiblePerson">Responsible Person:</label>
            <input
              type="text"
              id="responsiblePerson"
              name="responsiblePerson"
              required
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={responsiblePerson}
              onChange={(e) => setResponsiblePerson(e.target.value)}
            />

            {/* 4 digit year */}
            <label htmlFor="serviceYear">Service Year:</label>
            <input
              type="text"
              id="serviceYear"
              name="serviceYear"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={serviceYear}
              onChange={(e) => setServiceYear(e.target.value)}
            />

            <label htmlFor="serviceDate">Service Date:</label>
            <input
              type="text"
              id="serviceDate"
              name="serviceDate"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={serviceDate}
              onChange={(e) => setServiceDate(e.target.value)}
            />

            <label htmlFor="serviceCategory">Service Location:</label>
            <input
              type="text"
              id="serviceCategory"
              name="serviceCategory"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={serviceCategory}
              onChange={(e) => setServiceCategory(e.target.value)}
            />

            <label htmlFor="status">Status:</label>
            <input
              type="text"
              id="status"
              name="status"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />

            <button
              type="submit"
              className="bg-green-500 hover:bg-green-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded-md"
            >
              Submit
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
