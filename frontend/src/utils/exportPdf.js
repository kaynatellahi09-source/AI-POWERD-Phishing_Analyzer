import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const exportPdf = (emails) => {
    const doc = new jsPDF();

    // Document Header & Theme Customization
    doc.setFontSize(22);
    doc.setTextColor(255, 123, 0); // Vibrant Orange Theme Color
    doc.text("Secureinbox AI", 14, 20);

    doc.setFontSize(13);
    doc.setTextColor(148, 163, 184); // Slate Muted Text
    doc.text("AI Powered Gmail Phishing Analysis Report", 14, 30);

    doc.setFontSize(11);
    doc.text(
        `Generated: ${new Date().toLocaleString()}`,
        14,
        40
    );

    const total = emails.length;

    const safe = emails.filter(
        email => email.aiRisk === "Safe"
    ).length;

    const suspicious = emails.filter(email =>
        email.aiRisk === "Suspicious" ||
        email.aiRisk === "Moderately Suspicious" ||
        email.aiRisk === "Low Risk" ||
        email.aiRisk === "Slightly Suspicious"
    ).length;

    const highRisk = emails.filter(email =>
        email.aiRisk === "High Risk" ||
        email.aiRisk === "Critical"
    ).length;

    doc.setTextColor(30, 41, 59); // Dark text for summary metrics
    doc.text(`Total Emails : ${total}`, 14, 55);
    doc.text(`Safe : ${safe}`, 14, 63);
    doc.text(`Suspicious : ${suspicious}`, 14, 71);
    doc.text(`High Risk : ${highRisk}`, 14, 79);

    autoTable(doc, {
        startY: 90,
        head: [[
            "Sender",
            "Subject",
            "Risk",
            "Score",
            "Confidence"
        ]],
        body: emails.map(email => [
            email.from,
            email.subject,
            email.aiRisk,
            email.aiScore,
            `${email.confidence}%`
        ]),
        headStyles: {
            fillColor: [255, 123, 0], // Matching orange theme for table header
            textColor: [255, 255, 255],
            fontStyle: "bold"
        },
        alternateRowStyles: {
            fillColor: [248, 250, 252]
        }
    });

    doc.save("SecureinboxAI_Report.pdf");
};

export default exportPdf;