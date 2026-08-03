import { jsPDF } from "jspdf";
import { ResearchPaper, PaperSummary } from "../types";

export function exportSummaryToPdf(paper: ResearchPaper, summary: PaperSummary) {
  const doc = new jsPDF({
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = 20;

  // Header background banner (soft lavender/pink gradient effect)
  doc.setFillColor(248, 235, 242);
  doc.rect(0, 0, pageWidth, 35, "F");

  // Title
  doc.setTextColor(50, 40, 60);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("AI Research Assistant - Summary Report", margin, 15);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(100, 90, 110);
  doc.text(`Generated on: ${new Date().toLocaleDateString()} | Source: ${paper.title}`, margin, 23);

  cursorY = 45;

  // Paper Details Block
  doc.setFillColor(250, 250, 252);
  doc.roundedRect(margin, cursorY, contentWidth, 22, 3, 3, "FD");
  
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(40, 40, 50);
  doc.text(`Paper Title: ${paper.title}`, margin + 5, cursorY + 7);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(90, 90, 100);
  doc.text(`Pages: ${paper.pageCount || "N/A"} | Word Count: ${paper.wordCount || "N/A"} | Uploaded: ${paper.uploadedAt}`, margin + 5, cursorY + 15);

  cursorY += 30;

  // Executive Summary Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(180, 80, 130);
  doc.text("Executive Summary", margin, cursorY);
  cursorY += 6;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(50, 50, 60);

  const shortLines = doc.splitTextToSize(summary.shortSummary, contentWidth);
  doc.text(shortLines, margin, cursorY);
  cursorY += shortLines.length * 5 + 8;

  // Key Takeaways Section
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(180, 80, 130);
  doc.text("Key Takeaways", margin, cursorY);
  cursorY += 6;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(50, 50, 60);

  summary.keyTakeaways.forEach((item, index) => {
    const bulletText = `• ${item}`;
    const bulletLines = doc.splitTextToSize(bulletText, contentWidth - 5);
    
    // Check page overflow
    if (cursorY + bulletLines.length * 5 > 270) {
      doc.addPage();
      cursorY = 20;
    }

    doc.text(bulletLines, margin + 2, cursorY);
    cursorY += bulletLines.length * 5 + 2;
  });

  cursorY += 8;

  // Detailed Analysis Section
  const sections = [
    { title: "Background & Motivation", text: summary.detailedSummary.backgroundAndMotivation },
    { title: "Core Methodology", text: summary.detailedSummary.coreMethodology },
    { title: "Experimental Results", text: summary.detailedSummary.experimentalResults },
    { title: "Conclusion & Impact", text: summary.detailedSummary.conclusionAndImpact },
  ];

  sections.forEach((sec) => {
    if (cursorY + 25 > 270) {
      doc.addPage();
      cursorY = 20;
    }

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(70, 60, 90);
    doc.text(sec.title, margin, cursorY);
    cursorY += 5;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(60, 60, 70);

    const lines = doc.splitTextToSize(sec.text, contentWidth);
    doc.text(lines, margin, cursorY);
    cursorY += lines.length * 5 + 8;
  });

  // Footer on page
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 160);
    doc.text(`AI Research Assistant — Page ${i} of ${pageCount}`, margin, 287);
  }

  const filename = `${paper.title.replace(/[^a-zA-Z0-9]/g, "_").substring(0, 30)}_Summary.pdf`;
  doc.save(filename);
}
