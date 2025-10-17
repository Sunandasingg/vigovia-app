import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateLuxuryVigoviaPDF(data) {
    const doc = new jsPDF("p", "mm", "a4");

    // Colors
    const navy = [2, 31, 71];
    const gold = [213, 171, 0];
    const sky = [220, 230, 255];
    const lightGray = [245, 245, 245];

    // ----- Watermark -----
    doc.setTextColor(220, 220, 220);
    doc.setFont("times", "bold");
    doc.setFontSize(60);
    doc.text("VIGOVIA", 60, 150, { angle: 45, align: "center" });
    doc.setTextColor(0, 0, 0); // reset text color

    // ----- HEADER -----
    doc.setFillColor(...navy);
    doc.rect(0, 0, 210, 30, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("times", "bold");
    doc.text("✈️ VIGOVIA AVIATION", 14, 18);
    doc.setFontSize(10);
    doc.setFont("times", "normal");
    doc.text("Fly Beyond Ordinary – Private Journeys Redefined", 14, 26);

    // ----- Traveler Info -----
    doc.setFillColor(...sky);
    doc.roundedRect(10, 40, 190, 35, 4, 4, "F");
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Traveler Information", 14, 48);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Name: ${data.travelerName || "-"}`, 14, 55);
    doc.text(`Destination: ${data.destination || "-"}`, 14, 62);
    doc.text(`Travel Dates: ${data.startDate || "-"} to ${data.endDate || "-"}`, 14, 69);

    // ----- Flight & Hotel -----
    doc.setFillColor(...lightGray);
    doc.roundedRect(10, 80, 190, 40, 4, 4, "F");
    doc.setFont("helvetica", "bold");
    doc.text("Flight Details", 14, 88);
    doc.setFont("helvetica", "normal");
    doc.text(data.flightDetails || "N/A", 14, 95);
    doc.setFont("helvetica", "bold");
    doc.text("Hotel Details", 14, 105);
    doc.setFont("helvetica", "normal");
    doc.text(data.hotelDetails || "N/A", 14, 112);

    // ----- Itinerary Table -----
    const itineraryData = (data.activities || "")
        .split("\n")
        .filter((x) => x.trim())
        .map((item, i) => [`Day ${i + 1}`, item.trim()]);

    if (itineraryData.length > 0) {
        autoTable(doc, {
            startY: 130,
            head: [["Day", "Activity"]],
            body: itineraryData,
            theme: "grid",
            headStyles: { fillColor: navy, textColor: 255, fontStyle: "bold", font: "times" },
            styles: { fontSize: 11, font: "helvetica", cellPadding: 4 },
            alternateRowStyles: { fillColor: [245, 250, 255] },
            margin: { left: 10, right: 10 },
        });
    }

    // ----- Footer -----
    const pageHeight = doc.internal.pageSize.height;
    doc.setDrawColor(...gold);
    doc.setLineWidth(0.6);
    doc.line(15, pageHeight - 28, 195, pageHeight - 28);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Thank you for choosing Vigovia Aviation – Your journey, elevated.", 20, pageHeight - 20);
    doc.text("Contact: concierge@vigovia.com | +91 98765 43210 | www.vigoviaair.com", 20, pageHeight - 12);

    // Save PDF
    doc.save(`${data.travelerName || "Traveler"}_Vigovia_Itinerary.pdf`);
}
