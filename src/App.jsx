import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { generateLuxuryVigoviaPDF } from "./utils/pdfGenerator";

export default function App() {
  const [formData, setFormData] = useState({
    travelerName: "",
    destination: "",
    startDate: "",
    endDate: "",
    flightDetails: "",
    hotelDetails: "",
    activities: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    generateLuxuryVigoviaPDF(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex flex-col font-body">
      <Header />

      <main className="flex-grow flex items-start justify-center py-10 px-4">
        <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-2xl w-full border border-gray-200">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-8 text-center font-heading tracking-tight">
            Vigovia Luxury Itinerary Generator ✈️
          </h1>

          <div className="grid grid-cols-1 gap-6">
            {/* Name & Destination */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-800 font-semibold mb-2 font-body">Traveler Name</label>
                <input
                  name="travelerName"
                  value={formData.travelerName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-body shadow-sm"
                />
              </div>

              <div>
                <label className="block text-gray-800 font-semibold mb-2 font-body">Destination</label>
                <input
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-body shadow-sm"
                />
              </div>
            </div>

            {/* Start & End Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-800 font-semibold mb-2 font-body">Start Date</label>
                <input
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  placeholder="DD MMM YYYY"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-body shadow-sm"
                />
              </div>

              <div>
                <label className="block text-gray-800 font-semibold mb-2 font-body">End Date</label>
                <input
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  placeholder="DD MMM YYYY"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-body shadow-sm"
                />
              </div>
            </div>

            {/* Flight Details */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2 font-body">Flight Details</label>
              <textarea
                name="flightDetails"
                rows={2}
                value={formData.flightDetails}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-body shadow-sm resize-none"
              />
            </div>

            {/* Hotel Details */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2 font-body">Hotel Details</label>
              <textarea
                name="hotelDetails"
                rows={2}
                value={formData.hotelDetails}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-body shadow-sm resize-none"
              />
            </div>

            {/* Activities */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2 font-body">Activities (one per line)</label>
              <textarea
                name="activities"
                rows={5}
                value={formData.activities}
                onChange={handleChange}
                placeholder={`Day 1: Arrival & check-in\nDay 2: Private city tour\nDay 3: Luxury yacht experience`}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none font-body shadow-sm resize-none"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              className="w-full bg-gradient-to-r from-blue-900 to-blue-700 text-white py-4 mt-4 rounded-2xl font-semibold text-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
            >
              Generate Luxury PDF ✈️
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
