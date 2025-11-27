// generateInvoicePDF.js
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import autoTable from "jspdf-autotable";

export const createInvoicePDF = (data) => {
  const { companyInfo, clientInfo, items, subtotal, taxAmount, discount, total, currencySymbol } = data;
  const doc = new jsPDF();

  // 🔹 Company Info
  if (companyInfo.logo) {
    doc.addImage(companyInfo.logo, "PNG", 150, 10, 40, 20);
  }

  doc.setFontSize(18);
  doc.text("INVOICE", 14, 20);

  doc.setFontSize(12);
  doc.text(`From: ${companyInfo.name}`, 14, 35);
  doc.text(`Email: ${companyInfo.email}`, 14, 41);
  doc.text(`Phone: ${companyInfo.phone}`, 14, 47);
  doc.text(`Address: ${companyInfo.address}`, 14, 53);

  doc.text(`Bill To: ${clientInfo.name}`, 14, 65);
  doc.text(`Email: ${clientInfo.email}`, 14, 71);
  doc.text(`Address: ${clientInfo.address}`, 14, 77);

  // 🔹 Table
  const tableColumn = ["Id", "description", "Qty", "Price", "Total"];
  const tableRows = items.map((item) => [
    item.id,
    item.description,
    item.quantity,
    `${currencySymbol}${parseFloat(item.price).toFixed(2)}`,
    `${currencySymbol}${(parseFloat(item.quantity) * parseFloat(item.price)).toFixed(2)}`,
  ]);

  autoTable(doc, {
    startY: 90,
    head: [tableColumn],
    body: tableRows,
    theme: "striped",
    headStyles: { fillColor: [0, 166, 81] },
  });

  const finalY = doc.lastAutoTable.finalY || 100;

  // 🔹 Totals
  doc.text(`Subtotal: ${currencySymbol}${subtotal.toFixed(2)}`, 14, finalY + 10);
  doc.text(`Tax: ${currencySymbol}${taxAmount.toFixed(2)}`, 14, finalY + 16);
  doc.text(`Discount: ${currencySymbol}${discount.toFixed(2)}`, 14, finalY + 22);
  doc.text(`Total: ${currencySymbol}${total.toFixed(2)}`, 14, finalY + 30);

  return doc;
};

export const downloadInvoicePDF = (data) => {
  const doc = createInvoicePDF(data);
  doc.save("invoice.pdf");
};

export const getInvoicePreviewURL = (data) => {
  const doc = createInvoicePDF(data);
  const blob = doc.output("blob");
  return URL.createObjectURL(blob);
};

/* export const downloadPDF = async () => {
    const invoice = document.getElementById("invoice-template");
    const canvas = await html2canvas(invoice, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("invoice.pdf");
  }; */

  export const downloadPDF = async () => {
  const invoice = document.getElementById("invoice-template");

  if (!invoice) {
    console.error("❌ Invoice element not found");
    return;
  }

  // Wait a tiny bit to ensure fonts/images fully render
  await new Promise((resolve) => setTimeout(resolve, 200));

  // Use html2canvas to capture the invoice
  const canvas = await html2canvas(invoice, {
    scale: 2, // higher = better quality
    useCORS: true, // allow logo/images from external URLs
    backgroundColor: "#ffffff",
    scrollX: 0,
    scrollY: 0,
    windowWidth: invoice.scrollWidth,
  });

  const imgData = canvas.toDataURL("image/png");

  // A4 dimensions in mm
  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = 210;
  const pdfHeight = 297;

  // Canvas image size in pixels
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;

  // Convert pixel to mm (96 DPI → 25.4 mm per inch)
  const pxToMm = 0.264583;
  const imgWidthMm = imgWidth * pxToMm;
  const imgHeightMm = imgHeight * pxToMm;

  // Scale the image to fit within A4 page
  const scaleFactor = Math.min(pdfWidth / imgWidthMm, pdfHeight / imgHeightMm);
  const finalWidth = imgWidthMm * scaleFactor;
  const finalHeight = imgHeightMm * scaleFactor;

  // Center the image on the page
  const xOffset = (pdfWidth - finalWidth) / 2;
  const yOffset = 0;

  pdf.addImage(imgData, "PNG", xOffset, yOffset, finalWidth, finalHeight, "", "FAST");
  pdf.save("invoice.pdf");
};