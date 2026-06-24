"use client";

import { useParams } from "next/navigation";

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
  },
];

export default function Home() {
  const params = useParams();
  const id = params.id; // Access the 'id' parameter from the URL

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1>id: {academicServices.find((service) => service.id == id)?.id}</h1>
        <h2>Title: {academicServices.find((service) => service.id == id)?.title}</h2>
        <p>Description: {academicServices.find((service) => service.id == id)?.description}</p>
        <p>Responsible Person: {academicServices.find((service) => service.id == id)?.responsible_person}</p>
        <p>Service Category: {academicServices.find((service) => service.id == id)?.service_category}</p>
        <p>Service Year: {academicServices.find((service) => service.id == id)?.service_year}</p>
        <p>Created At: {academicServices.find((service) => service.id == id)?.created_at}</p>
        <p>Updated At: {academicServices.find((service) => service.id == id)?.updated_at}</p>
      </main>
    </div>
  );
}
