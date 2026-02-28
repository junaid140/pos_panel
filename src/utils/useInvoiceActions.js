// src/hooks/useInvoiceActions.js
import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { InvoiceDisplay } from "../components/dashbord/PrintPopup";

// Utility to generate invoice details
const getInvoiceDetails = (data, orderId, date = new Date()) => ({
  date: date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }),
  time: date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  }),
  invoiceNo: orderId || `INV-${Date.now().toString().slice(-8)}`,
  subtotal: Math.round(
    data?.items?.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0) || 0
  ),
  discountAmount: (() => {
    if (!data.discount) return 0;
    if (typeof data.discount === "string" && data.discount.includes("%")) {
      return Math.round((subtotal * parseFloat(data.discount)) / 100);
    }
    return Math.round(parseFloat(data.discount) || 0);
  })(),
  total: Math.round(data.total || 0),
});

// 👇 Main reusable hook
export const useInvoiceActions = () => {
  const componentRef = useRef(null);

  // ✅ PRINT FUNCTION — works anywhere
  const handlePrint = (data, orderId, createdAt) => {
    const date = createdAt ? new Date(createdAt) : new Date();
    const invoiceDetails = getInvoiceDetails(data, orderId, date);

    const printContent = document.getElementById("invoice-print-content");
    if (!printContent) {
      alert("Invoice content not ready. Please try again.");
      return;
    }

    const printWindow = window.open("", "_blank", "width=800,height=600");
    if (!printWindow) {
      alert("Please allow popups to print.");
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice - ${invoiceDetails.invoiceNo}</title>
          <style>
            body {
              margin: 0;
              padding: 20mm;
              font-family: Arial, sans-serif;
              font-size: 14px;
              line-height: 1.6;
              background: #f0f0f0;
              color: #000;
            }
            @page { size: A4; margin: 0; }
            * { box-sizing: border-box; }
          </style>
        </head>
        <body>
          ${printContent.outerHTML}
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();

    printWindow.onload = () => {
      printWindow.print();
      // Optional: auto-close after print
      // setTimeout(() => printWindow.close(), 1000);
    };
  };

  // ✅ DOWNLOAD PDF FUNCTION — works anywhere
  const handleDownloadPDF = async (data, orderId, createdAt) => {
    try {
      const element = componentRef.current;
      if (!element) throw new Error("Invoice element not found");

      const date = createdAt ? new Date(createdAt) : new Date();
      const invoiceDetails = getInvoiceDetails(data, orderId, date);

      // Small delay for layout stability
      await new Promise(resolve => setTimeout(resolve, 300));

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#f0f0f0",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Invoice-${invoiceDetails.invoiceNo}.pdf`);
    } catch (error) {
      console.error("PDF generation error:", error);
      alert("Failed to generate PDF. Try again or use Print.");
    }
  };

  // ✅ Return everything needed
  return {
    componentRef,
    InvoiceDisplay,
    handlePrint,
    handleDownloadPDF,
    getInvoiceDetails, // optional — if you need to precompute
  };
};