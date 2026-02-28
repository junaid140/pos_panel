// src/components/dashbord/PrintPopup.jsx
import React, { useEffect } from "react";
import { useInvoiceActions } from "../../utils/useInvoiceActions";

// ✅ Define InvoiceDisplay HERE (or move it to separate file if preferred)
export const InvoiceDisplay = React.forwardRef(({ data, invoiceDetails }, ref) => {
  const { subtotal, discountAmount, total } = invoiceDetails;

  return (
    <div
      ref={ref}
      id="invoice-print-content"
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: "20mm",
        boxSizing: "border-box",
        backgroundColor: "#f0f0f0", // Light gray
        color: "#000",
        fontFamily: "Arial, sans-serif",
        fontSize: "14px",
        lineHeight: "1.6",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "40px",
          paddingBottom: "20px",
          borderBottom: "2px solid #000",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "32px",
              fontStyle: "italic",
              margin: "0 0 10px 0",
              color: "#000",
            }}
          >
            Royal Sanitary Store
          </h1>
          <p style={{ margin: "2px 0", color: "#666" }}>Ghos ul Azam, Nadla chock, Near Hanzala Mosque, Multan </p>
          <p style={{ margin: "2px 0", color: "#666" }}>Phone: 0320-0772636</p>
          <p style={{ margin: "2px 0", color: "#666" }}>Phone2: 0303-8540852</p>
          <p style={{ margin: "2px 0", color: "#666" }}>Email: royalsanitaryshop@gmail.com</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "bold", margin: "0 0 10px 0" }}>
            INVOICE
          </h2>
          <p style={{ margin: "2px 0" }}>
            <strong>Invoice #:</strong> {invoiceDetails.invoiceNo}
          </p>
          <p style={{ margin: "2px 0" }}>
            <strong>Date:</strong> {invoiceDetails.date}
          </p>
          <p style={{ margin: "2px 0" }}>
            <strong>Time:</strong> {invoiceDetails.time}
          </p>
        </div>
      </div>

      {/* Customer Info */}
      <div
        style={{
          backgroundColor: "#e0e0e0",
          padding: "15px",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      >
        <h3 style={{ fontSize: "16px", fontWeight: "bold", margin: "0 0 10px 0" }}>
          Bill To:
        </h3>
        <p style={{ margin: "4px 0" }}>
          <strong>Customer Name:</strong> {data.customerName || "Walk-in Customer"}
        </p>
        <p style={{ margin: "4px 0" }}>
          <strong>Phone Number:</strong> {data.customerNo || "N/A"}
        </p>
        <p style={{ margin: "4px 0" }}>
          <strong>Payment Method:</strong>{" "}
          {data.method === "cash"
            ? "Cash"
            : data.method === "bank"
            ? "Bank Transfer"
            : "N/A"}
        </p>
      </div>

      {/* Items Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "30px" }}>
        <thead>
          <tr>
            <th style={headerStyle}>S.No</th>
            <th style={headerStyle}>Item Description</th>
            <th style={{ ...headerStyle, textAlign: "center" }}>Qty</th>
            <th style={{ ...headerStyle, textAlign: "right" }}>Unit Price (Rs)</th>
            <th style={{ ...headerStyle, textAlign: "right" }}>Amount (Rs)</th>
          </tr>
        </thead>
        <tbody>
          {data?.items?.length > 0 ? (
            data.items.map((item, idx) => (
              <tr key={idx}>
                <td style={cellStyle}>{idx + 1}</td>
                <td style={cellStyle}>{item.name || `Item ${idx + 1}`}</td>
                <td style={{ ...cellStyle, textAlign: "center" }}>{item.quantity || 1}</td>
                <td style={{ ...cellStyle, textAlign: "right" }}>
                  Rs {Math.round((item.price || 0) / (item.quantity || 1))}
                </td>
                <td style={{ ...cellStyle, textAlign: "right" }}>Rs {Math.round(item.price || 0)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ padding: "30px", textAlign: "center", color: "#999" }}>
                No items in this invoice
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "30px" }}>
        <div style={{ width: "300px" }}>
          <div style={totalRowStyle}>
            <span>Subtotal:</span>
            <span style={{ fontWeight: "bold" }}>Rs {subtotal}</span>
          </div>
          {discountAmount > 0 && (
            <div style={{ ...totalRowStyle, color: "#dc3545" }}>
              <span>Discount:</span>
              <span style={{ fontWeight: "bold" }}>- Rs {discountAmount}</span>
            </div>
          )}
          <div style={{ ...totalRowStyle, borderTop: "2px solid #000", marginTop: "8px", fontSize: "18px", fontWeight: "bold" }}>
            <span>Total:</span>
            <span>Rs {total}</span>
          </div>
        </div>
      </div>

      {/* Notes & Footer */}
      {data.note && (
        <div
          style={{
            backgroundColor: "#fff9e6",
            padding: "15px",
            marginBottom: "30px",
            border: "1px solid #ffc107",
            color: "#856404",
          }}
        >
          <strong>Note:</strong> {data.note}
        </div>
      )}
      <div style={{ marginTop: "50px", paddingTop: "20px", borderTop: "1px solid #dee2e6", textAlign: "center", color: "#666", fontSize: "12px" }}>
        Thank you for your business!
      </div>
    </div>
  );
});

InvoiceDisplay.displayName = "InvoiceDisplay";

// Styles (copy from your existing code)
const headerStyle = {
  padding: "12px",
  textAlign: "left",
  fontWeight: "bold",
  color: "#000",
  backgroundColor: "#d6d6d6",
  borderBottom: "2px solid #999",
};

const cellStyle = {
  padding: "10px",
  borderBottom: "1px solid #ccc",
};

const totalRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "8px 0",
  borderBottom: "1px solid #e9ecef",
};

// ✅ Main PrintPopup Component
const PrintPopup = ({ onClose, data, orderId, createdAt }) => {
  const { componentRef, handlePrint, handleDownloadPDF } = useInvoiceActions();

  // Debug log
  useEffect(() => {
    if (componentRef.current) {
      console.log("✅ Invoice DOM Ready");
    }
  }, [componentRef.current]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-green-600">✓ Invoice</h2>
          <div className="flex gap-2">
            <button
              onClick={() => handlePrint(data, orderId, createdAt)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              🖨️ Print
            </button>
            <button
              onClick={() => handleDownloadPDF(data, orderId, createdAt)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              📄 Download PDF
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
            >
              ✕ Close
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-4 bg-gray-50">
          <InvoiceDisplay
            ref={componentRef}
            data={data}
            invoiceDetails={{
              date: createdAt
                ? new Date(createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })
                : new Date().toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  }),
              time: createdAt
                ? new Date(createdAt).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
              invoiceNo: orderId || `INV-${Date.now().toString().slice(-8)}`,
              subtotal: Math.round(
                data?.items?.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0) || 0
              ),
              discountAmount: data.discount
                ? typeof data.discount === "string" && data.discount.includes("%")
                  ? Math.round(
                      (data.items.reduce((sum, item) => sum + (item.price || 0), 0) *
                        parseFloat(data.discount)) /
                        100
                    )
                  : Math.round(parseFloat(data.discount) || 0)
                : 0,
              total: Math.round(data.total || 0),
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PrintPopup;

// ✅ NOW THIS WORKS — InvoiceDisplay is defined and exported above
// export { InvoiceDisplay };