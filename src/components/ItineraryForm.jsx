import { useState } from "react";

export default function ItineraryForm({ onGenerate }) {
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

    const handleSubmit = (e) => {
        e.preventDefault();
        onGenerate(formData);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-lg mx-auto space-y-4"
        >
            <h2 className="text-2xl font-bold text-center text-blue-700">
                Vigovia Travel Itinerary
            </h2>

            {Object.keys(formData).map((key) => (
                <div key={key}>
                    <label className="block text-sm font-semibold text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, " $1")}
                    </label>
                    <input
                        type="text"
                        name={key}
                        value={formData[key]}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>
            ))}

            <button
                type="submit"
                className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800 transition"
            >
                Get Itinerary
            </button>
        </form>
    );
}
