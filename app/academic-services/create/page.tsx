
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-white font-sans text-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white  sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          {/* Title */}
          <div className="flex flex-row items-center gap-6 text-center sm:items-start sm:text-left">
            <h1>สร้างกิจกรรมบริการวิชาการ</h1>
          </div>
          {/* Search and Filter Section */}
          <form className="flex flex-col gap-4">
            <label htmlFor="title">Title:</label>
            <input type="text" id="title" name="title" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <label htmlFor="description">Description:</label>
            <input type="text" id="description" name="description" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"/>

            <label htmlFor="responsiblePerson">Responsible Person:</label>
            <input
              type="text"
              id="responsiblePerson"
              name="responsiblePerson"
              className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <label htmlFor="serviceYear">Service Year:</label>
            <input type="text" id="serviceYear" name="serviceYear" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <label htmlFor="serviceDate">Service Date:</label>
            <input type="text" id="serviceDate" name="serviceDate" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <label htmlFor="serviceCategory">Service Location:</label>
            <input type="text" id="serviceCategory" name="serviceCategory" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <label htmlFor="status">Status:</label>
            <input type="text" id="status" name="status" className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />

            <button type="submit" className="bg-green-500 hover:bg-green-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded-md">
              Submit
            </button>
          </form>
          {/* Card Section */}
        </div>
      </main>
    </div>
  );
}
