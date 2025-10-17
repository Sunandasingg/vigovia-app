export default function ItineraryPreview({ data }) {
    return (
        <div
            id="itinerary-preview"
            className="bg-white w-[210mm] min-h-[297mm] mx-auto p-10 shadow-xl rounded-xl text-gray-800 font-sans"
        >
            <div className="flex justify-between items-center border-b pb-4 mb-4">
                <h1 className="text-3xl font-bold text-blue-700">VIGOVIA</h1>
                <span className="text-sm text-gray-500">Travel Itinerary</span>
            </div>

            <section className="space-y-2">
                <p><b>Traveler:</b> {data.travelerName}</p>
                <p><b>Destination:</b> {data.destination}</p>
                <p><b>Dates:</b> {data.startDate} - {data.endDate}</p>
                <p><b>Flight Details:</b> {data.flightDetails}</p>
                <p><b>Hotel Details:</b> {data.hotelDetails}</p>
                <p><b>Activities:</b> {data.activities}</p>
            </section>

            <footer className="border-t mt-6 pt-4 text-center text-sm text-gray-500">
                ✈️ Thank you for choosing Vigovia – Fly Beyond!
            </footer>
        </div>
    );
}
