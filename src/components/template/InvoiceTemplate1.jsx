import React from "react";
import {
  Box,
  Paper,
    Grid,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Divider,
  TableContainer,
} from "@mui/material";

export default function InvoiceTemplate1({ data }) {
  const {
    basicInfo,
    companyInfo,
    clientInfo,
    items,
    subtotal,
    taxAmount,
    discount,
    total,
    currencySymbol,
  } = data || {};

  return (
    <Box
      sx={{
        width: "794px", // A4 width
        minHeight: "1123px",
        mx: "auto",
        p: 4,
        bgcolor: "white",
        color: "black",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* HEADER SECTION */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        {/* Company Info */}
        <Box>
          {companyInfo?.logo && (
            <img
              src={companyInfo.logo}
              alt="Company Logo"
              style={{ width: 100, height: "auto", marginBottom: 8 }}
            />
          )}
          <Typography variant="h6" fontWeight="bold">
            {companyInfo?.name || "Your Business Name"}
          </Typography>
          
        </Box>

        {/* Invoice Info */}
        <Box textAlign="right" >
          <Typography variant="h5" fontWeight="bold" color="text.secondary">
            Invoice
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 2 }}>
            Issue date: {data?.issueDate || new Date().toLocaleDateString()}
          </Typography>
          <Typography variant="subtitle1">
            Due date: {basicInfo.dueDate || "—"}
          </Typography>
          <Typography variant="subtitle1">Reference: {basicInfo.invoiceNo || "—"}</Typography>
        </Box>
      </Box>

      {/* CLIENT SECTION */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6"fontWeight="bold" sx={{ mb: 1 }}>
          BILL TO
        </Typography>
        <Typography variant="subtitle2">{clientInfo?.name || "Shakir Ahmed"}</Typography>
        <Typography variant="subtitle2">{clientInfo?.address||"Mogordsvagen 31 14343"}</Typography>
        <Typography variant="subtitle2">{clientInfo?.email||"shakir@gmail.com"}</Typography>
        <Typography variant="subtitle2">{clientInfo?.phone||"+460993993939"}</Typography>
      </Box>

      {/* INVOICE SUMMARY BAR */}
      <Box
        sx={{
          display: "flex",
          mb: 2,
          "& > div": {
            flex: 1,
            p: 1.5,
            color: "white",
            fontWeight: "bold",
            textAlign: "center",
          },
        }}
      >
        <Box sx={{ bgcolor: "#7f7d74ff", color: "black" }}>
          Invoice No: {data?.invoiceNumber || "2022435"}
        </Box>
        <Box sx={{ bgcolor: "#494843ff", color: "black" }}>
          Issue date: {data?.issueDate || new Date().toLocaleDateString()}
        </Box>
        <Box sx={{ bgcolor: "#494843ff", color: "black" }}>
          Due date: {data?.dueDate || "—"}
        </Box>
        <Box sx={{ bgcolor: "#2f2f2f" }}>
          Total due ({currencySymbol}):{" "}
          {(total || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </Box>
      </Box>

      {/* ITEM TABLE */}
      
      <Table
  sx={{
    mb: 3,
    border: "1px solid rgba(0, 0, 0, 0.5)", // outer border only
    borderRadius: 1,
    
    overflow: "hidden",
    "& th, & td": {
      borderBottom: "none", // ❌ no inner horizontal lines
      padding: "6px 8px", // tighter padding for compactness
      fontSize: "0.9rem",
    },
    "& th": {
      backgroundColor: "rgba(0, 0, 0, 0.04)",
      fontWeight: 600,
    },
    "& .MuiTableRow-root:not(:last-child)": {
      borderBottom: "4px solid transparent", // subtle spacing between rows
    },
    
  }}
  size="small"
>
  <TableHead>
    <TableRow>
      <TableCell>Id</TableCell>
      <TableCell>Description</TableCell>
      <TableCell align="center">Qty</TableCell>
      <TableCell align="right">Unit Price ({currencySymbol})</TableCell>
      <TableCell align="right">Amount ({currencySymbol})</TableCell>
    </TableRow>
  </TableHead>

  <TableBody>
    {items?.map((item, i) => {
      const amount =
        (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0);
      return (
        <TableRow key={i}>
          <TableCell>{item.id}</TableCell>
          <TableCell>{item.description}</TableCell>
          <TableCell align="center">{item.quantity}</TableCell>
          <TableCell align="right">
            {parseFloat(item.price || 0).toFixed(2)}
          </TableCell>
          <TableCell align="right">{amount.toFixed(2)}</TableCell>
        </TableRow>
      );
    })}
    {Array.from({ length: Math.max(0, 10 - items.length) }).map((_, i) => (
      <TableRow key={`empty-${i}`}>
        <TableCell colSpan={5} sx={{ height: "30px" }} />
      </TableRow>
    ))}
  </TableBody>
</Table>


      {/* TOTALS SECTION */}
      <Box sx={{ textAlign: "right", mt: 3 }}>
        <Typography variant="h6">Subtotal: {currencySymbol}{subtotal.toFixed(2)}</Typography>
        <Typography variant="h6">Tax: {currencySymbol}{taxAmount.toFixed(2)}</Typography>
        <Typography variant="h6">Discount: {currencySymbol}{discount.toFixed(2)}</Typography>
        <Divider sx={{ my: 1 }} />
        <Typography variant="h5" fontWeight="bold">
          Total: {currencySymbol}{total.toFixed(2)}
        </Typography>
      </Box>
      

      {/* FOOTER */}
      <Box
        sx={{
          mt: 6,
          pt: 2,
          borderTop: "1px solid #ccc",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "gray",
        }}
      >
        <Typography>{companyInfo?.name || "Your Business Name"}</Typography>
        <Typography>
          {companyInfo?.address || "Your Address"} |{" "}
          {companyInfo?.email || "youremail@company.com"}
        </Typography>
        <Typography>
          {companyInfo?.phone || "+0000000000"} | www.yourbusinessname.com
        </Typography>
      </Box>
    </Box>
  );
}
