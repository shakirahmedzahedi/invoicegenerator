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
} from "@mui/material";
import bpic from '../../assets/bpic.png';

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
    OtherInfo,
  } = data || {};

  const parts = total.toString().split(".");

  return (
    <Box
      sx={{
        width: "794px", // A4 width
        minHeight: "1123px",
        mx: "auto",
        p: 2,
        bgcolor: "white",
        color: "black",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* HEADER SECTION */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        {/* Company Info */}
        <Box>
          {companyInfo?.logo?  (
            <img
              src={companyInfo.logo}
              alt="Company Logo"
              style={{ width: 100, height: "auto", marginBottom: 8 }}
            />
          ):
          (<Typography variant="h6" fontWeight="bold">
            {companyInfo?.name || "Your Business Name"}
          </Typography>)
        }
        </Box>
         <Box sx={{ pt: 6, mb: 4 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
          Avimottagare
        </Typography>
        <Typography variant="subtitle2">
          {clientInfo?.name || ""}
        </Typography>
        <Typography variant="subtitle2">
          {clientInfo?.address || ""}
        </Typography>
        <Typography variant="subtitle2">
          {clientInfo?.email || ""}
        </Typography>
        <Typography variant="subtitle2">
          {clientInfo?.phone || ""}
        </Typography>
      </Box>

        {/* Invoice Info */}
        <Box textAlign="left" sx={{ pt: 2 }}>
          <Typography variant="h5" fontWeight="bold" color="text.secondary">
            Invoice
          </Typography>
          <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 2 }}>
            Utskriftsdatum: &nbsp;{data?.issueDate || new Date().toLocaleDateString()}
          </Typography>
          <Typography variant="subtitle2" fontWeight="bold">
            Reference/OCR: &nbsp;{basicInfo?.invoiceNo || "—"}
          </Typography>
        </Box>
      </Box>

      {/* CLIENT SECTION */}
     

      {/* INVOICE SUMMARY BAR */}
      

      {/* ITEM TABLE */}
      <Table
        sx={{
          mb: 1,
          border: "1px solid rgba(0, 0, 0, 0.5)",
          borderRadius: 1,
          overflow: "hidden",
          "& th, & td": {
            borderBottom: "none",
            padding: "6px 8px",
            fontSize: "0.9rem",
          },
          "& th": {
            backgroundColor: "rgba(0, 0, 0, 0.04)",
            fontWeight: 600,
          },
          "& .MuiTableRow-root:not(:last-child)": {
            borderBottom: "4px solid transparent",
          },
        }}
        size="small"
      >
        <TableHead>
          <TableRow>
            <TableCell>Id</TableCell>
            <TableCell>Beskrivning</TableCell>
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
          {Array.from({ length: Math.max(0, 10 - (items?.length || 0)) }).map(
            (_, i) => (
              <TableRow key={`empty-${i}`}>
                <TableCell colSpan={5} sx={{ height: "30px" }} />
              </TableRow>
            )
          )}
        </TableBody>
      </Table>

      {/* TOTALS SECTION */}
      <Box sx={{ textAlign: "right", mt: 3 }}>
        <Typography variant="h6">
          Subtotal: {currencySymbol}
          {(subtotal || 0).toFixed(2)}
        </Typography>
        <Typography variant="h6">
          Tax: {currencySymbol}
          {(taxAmount || 0).toFixed(2)}
        </Typography>
        <Typography variant="h6">
          Discount: {currencySymbol}
          {(discount || 0).toFixed(2)}
        </Typography>
        <Divider sx={{ my: 1 }} />
        <Typography variant="h5" fontWeight="bold">
          Belopp att betala:&nbsp;&nbsp;&nbsp; {currencySymbol}
          {(total || 0).toFixed(2)}
        </Typography>
      </Box>
      <Typography variant="subtitle2" fontWeight={"bold"}>
          NB:&nbsp;{OtherInfo?.additionalInfo || "Tack för att du gör affärer med oss!"}
          
        </Typography>

<Box
        sx={{
          display: "flex",
          mt: 2,
          pt: 2,
          border: "1px solid #837d7dff",
          "& > div": {
            flex: 1,
            p: 1.5,
            color: "white",
            fontWeight: "bold",
            textAlign: "left",
          },
        }}
      >
       <Grid container spacing={3}>
        <Grid size={{ xs: 3, sm: 3, md:3 }}>
          <Typography variant="body1" sx={{ color: "black", fontWeight: "bold" }}>
             Avsändare
            </Typography>
         
          <Typography variant="body1" sx={{ mt: 0.5, color: "black", fontWeight: "normal" }}>
            {companyInfo?.name || "Huge Bostäder AB"}
            </Typography>

          </Grid>
          <Grid size={{ xs: 3, sm: 3, md:3 }}>
            <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
               Adress
            </Typography>
          
          <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "normal" }}>
            {companyInfo?.address || ""}
            </Typography>
             <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
               {companyInfo?.postCode || ""}&nbsp;&nbsp;
            {companyInfo?.city || ""}
            </Typography>
            

          </Grid>
          <Grid size={{ xs: 3, sm: 3, md:3 }}>
            <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
               Webbplats
            </Typography>
         
          <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "normal" }}>
            {companyInfo?.address || "hugebostader.se"}
            
            </Typography>

          </Grid>
           <Grid size={{ xs: 3, sm: 3, md:3 }}>
          Bankgiro
          <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
           Bankgiro: &nbsp;{OtherInfo?.bankAccountNo | ""} 
          </Typography>

          </Grid>
          
        </Grid>
      </Box>
      {/* BANKGIRO SECTION - FIXED */}
      <Paper
        variant="outlined"
        sx={{
          border: "0px solid #000",
          p: 0,
          mt: 4,
          fontSize: "0.75rem",
          backgroundColor: "#fff",
        }}
      >
        {/* Top Header Row */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #000",
            p: 0,
          }}
        >
          {/* Left - bankgirот */}
          {/* <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "0.9rem" }}>
            bankgirот
          </Typography> */}
          <Box sx={{}}>
            <img src={bpic} alt="" />
          </Box>

          {/* Right - INBETALNING/GIRERING AVI */}
          <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "0.75rem" }}>
            INBETALNING/GIRERING AVI
          </Typography>
        </Box>

        {/* Second Row - Instructions and OCR */}
        <Box
          sx={{
            display: "flex",
            borderBottom: "0px solid #ccc",
            minHeight: "50px",
          }}
        >
          {/* Left side - Payment Instructions */}
          <Box sx={{ flex: 1, p: 0, borderRight: "1px solid #ccc" }}>
            <Typography variant="caption" sx={{ fontSize: "0.7rem", display: "block", mb: 0.2 }}>
              Med denna avi kan du betala på alla bankkontor eller via
            </Typography>
            <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>
              * Bankgiro &nbsp;&nbsp;&nbsp; * Personkonto
            </Typography>
            <br />
            <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>
              * Privatgiro &nbsp;&nbsp;&nbsp; * Balanskonto
            </Typography>
            <br />
            <Typography variant="caption" sx={{ fontSize: "0.7rem" }}>
              * Sparbanksgiro
            </Typography>
          </Box>

          {/* Right side - OCR */}
          <Box sx={{ width: "350px", textAlign: "center", display: "flex", flexDirection: "row",  border: "1px solid #ccc", alignItems: "baseline"}}>
            <Box
              sx={{
                
                px: 1,
               /*  display: "inline-block", */
                fontSize: "0.65rem",
                lineHeight: "1", 
                m: 0,
                p: 0,
                
              }}
            >
              Inbet avgift (ifylles av banken)
            </Box>
            <Typography
              variant="h4"
              
              sx={{ letterSpacing: 2,
      lineHeight: "1",       // ← IMPORTANT
      m: 0,                    // remove default margins
      p: 0, 
    fontWeight:"bold"}}
            >
              OCR
            </Typography>
          </Box>
        </Box>

        {/* Middle Content Row */}
        <Box
          sx={{
            display: "flex",
            borderBottom: "1px solid #ccc",
            minHeight: "100px",
          }}
        >
          {/* Left - Sender Info in single line format */}
          <Box sx={{ flex: 1, p: 2, borderRight: "1px solid #ccc" }}>
            <Typography
              variant="caption"
              sx={{ fontSize: "0.75rem", display: "block" }}
            >
              <strong>Betalningsavsändare</strong>
              <br />
              {clientInfo?.name || "Shakir Ahmed Zahedi"}
              <br />
              {clientInfo?.address || "Mogårdsvägen 31"}
              <br />
              {clientInfo?.postalCode || "143 43 VÅRBY"}
            </Typography>
          </Box>

          {/* Right - Invoice Details */}
          <Box sx={{ width: "350px", p: 1 }}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="caption"
                sx={{ fontSize: "0.75rem", display: "block" }}
              >
                Avinr:
              </Typography>
              <Typography variant="body2" fontWeight="bold">
                {basicInfo?.invoiceNo || "11661527"}
              </Typography>
            </Box>

            <Box sx={{ mb: 1 }}>
              <Typography
                variant="caption"
                sx={{ fontSize: "0.75rem", display: "block" }}
              >
                Betalas senast
              </Typography>
              <Typography variant="body2" fontWeight="bold">
                {basicInfo?.dueDate || "2025-10-31"}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 1,
                pt: 1,
                borderTop: "1px solid #000",
              }}
            >
              <Box>
                <Typography
                  variant="caption"
                  sx={{ fontSize: "0.65rem", display: "block" }}
                >
                  Till bankgironr
                </Typography>
                <Typography variant="body2" fontWeight="bold">
                  {companyInfo?.bankgiro || "866-4922"}
                </Typography>
              </Box>
              <Box>
                <Typography
                  variant="caption"
                  sx={{ fontSize: "0.65rem", display: "block" }}
                >
                  Betalnings mottagare
                </Typography>
                <Typography variant="body2" fontWeight="bold">
                  {companyInfo?.name || "Huge Bostäder AB"}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Bottom Warning Row */}
        <Box sx={{ display: "flex", p: 1, borderBottom: "1px solid #ccc",}}>
          <Typography
            variant="caption"
            sx={{ flex: 1, fontSize: "0.65rem", fontWeight: "bold" }}
          >
            VÅR GOD GÖR INGA ÄNDRINGAR
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 1,
              textAlign: "center",
              fontSize: "0.65rem",
              fontWeight: "bold",
            }}
          >
            MEDDELANDE KAN INTE LÄMNAS PÅ AVIN
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 1,
              textAlign: "right",
              fontSize: "0.65rem",
              fontWeight: "bold",
            }}
          >
            DEN AVLÄSES MASKINELLT
          </Typography>
        </Box>


<Box sx={{ display: "flex"}}>
          <Typography
            variant="caption"
            sx={{ flex: 1, fontSize: "0.65rem", fontWeight: "bold" }}
          >
            Referensnr
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 1,
              textAlign: "center",
              fontSize: "0.65rem",
              fontWeight: "bold",
            }}
          >
            Kronor
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 1,
              textAlign: "right",
              fontSize: "0.65rem",
              fontWeight: "bold",
            }}
          >
            Öre
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 2,
              textAlign: "right",
              fontSize: "0.65rem",
              fontWeight: "bold",
            }}
          >
           
          </Typography>
        </Box>
<Box sx={{ display: "flex"}}>
          <Typography
            variant="caption"
            sx={{ flex: 1, fontSize: "0.75rem", fontWeight: "normal" }}
          >
            #&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{basicInfo?.invoiceNo|| 8900566496406}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 1,
              textAlign: "center",
              fontSize: "0.75rem", fontWeight: "normal"
            }}
          >
           #&nbsp;&nbsp;&nbsp;&nbsp;{parts[0]|| 10000}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 1,
              textAlign: "right",
              fontSize: "0.75rem",
               fontWeight: "normal"
            }}
          >
            {parts[1].substring(0,2) || "00"}&nbsp;&nbsp;{">"}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              flex: 2,
              textAlign: "right",
             fontSize: "0.75rem", 
             fontWeight: "normal"
            }}
          >
           {OtherInfo?.bankAccountNo| ""}#
          </Typography>
        </Box>
        

      </Paper>

      {/* FOOTER */}
      <Box
        sx={{
          mt: 1,
          pt: 0,
          borderTop: "1px solid #ccc",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "gray",
        }}
      >
        <Typography>Powered By:</Typography>
        <Typography>
          {companyInfo?.address || "Your Address"} |{" "}
          {companyInfo?.email || "youremail@company.com"}
        </Typography>
        
      </Box>
    </Box> 
  );
}