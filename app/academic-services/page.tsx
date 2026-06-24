"use client";

// import Card from "@/component/card";
import  { useEffect, useState } from "react";
import axios from "axios";


export default function Home() {
    // Mock data for academic services
    const academicServices = [
        {
            id: "1",
            title: "Academic Service 1",
            description: "Description of Academic Service 1",
            responsible_person: "John Doe",
            service_category: "Category A",
            service_year: "2023",
            status: "active",
            created_at: "2023-01-01",
            updated_at: "2023-01-02",
        },
        {
            id: "2",
            title: "Academic Service 2",
            description: "Description of Academic Service 2",
            service_year: "2023",
            created_at: "2023-01-03",
            updated_at: "2023-01-04",
        }
    ];

    // const [academicServices, setAcademicServices] = useState([]);

//   useEffect(() => {
//     fetchAcademicServices();
//   }, []);

//   const fetchAcademicServices = async () => {
//     try {
//       const response = await axios.get("/api/academic");
//       setAcademicServices(response.data);
//     } catch (error) {
//       console.error("Error fetching academic services:", error);
//     }
//   };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white font-sans text-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          {/* Title */}
          <div className="flex flex-row items-center gap-6 text-center sm:items-start sm:text-left">
            <h1>รายการกิจกรรมบริการวิชาการ</h1>
          </div>
          {/* Search and Filter Section */}
          <div>
            <h1>Search Bar</h1>
            <h1>Filter</h1>
          </div>
          {/* Card Section */}
          <div>
            {academicServices.map((service: any) => (
              <tr key={service.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {service.title}
                  </div>
                  <div className="text-sm font-medium text-gray-900">
                    {service.service_year}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="text-sm text-gray-900">{service.description}</div>
                    <div className="text-sm text-gray-500">Create: {service.created_at}</div>
                    <div className="text-sm text-gray-500">Update:{service.updated_at}</div>
                </td>
              </tr>
            ))}
          </div>
        </div>
        {/* Empty State */}
        {/* <div>
          <p>No academic services found.</p>
        </div> */}
      </main>
    </div>
  );
}
