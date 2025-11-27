import { Box, Typography, Table, TableHead, TableBody, TableRow, TableCell, Divider } from "@mui/material";

export default function InvoiceTemplate( {data} ) {
  const { companyInfo, clientInfo, items, subtotal, taxAmount, discount, total, currencySymbol } = data;

  console.log("InvoiceTemplate data:", {data});
  return (
    <Box
  id="invoice-template"
  sx={{
    width: "100%",
    maxWidth: "800px", // Allow responsive shrinking
    mx: "auto",
    p: { xs: 2, sm: 3, md: 4 },
    backgroundColor: "white",
    color: "black",
    borderRadius: 2,
    boxShadow: 2,
  }}
>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Box>
          {companyInfo.logo && (
            <img
              src={companyInfo.logo}
              alt="Logo"
              style={{ width: 80, height: 80, objectFit: "contain" }}
            />
          )}
          <Typography variant="h5">{companyInfo.name || "Company Name"}</Typography>
          <Typography variant="body2">{companyInfo.address}</Typography>
          <Typography variant="body2">{companyInfo.email}</Typography>
          <Typography variant="body2">{companyInfo.phone}</Typography>
        </Box>

        <Box textAlign="right">
          <Typography variant="h4" sx={{ fontWeight: "bold", color: "primary.main" }}>
            INVOICE
          </Typography>
          <Typography variant="body2">
            Date: {new Date().toLocaleDateString()}
          </Typography>
        </Box>
      </Box>

      {/* Client Info */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Bill To:
        </Typography>
        <Typography>{clientInfo.name}</Typography>
        <Typography>{clientInfo.address}</Typography>
        <Typography>{clientInfo.email}</Typography>
        <Typography>{clientInfo.phone}</Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Items Table */}
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "primary.main" }}>
            <TableCell sx={{ color: "white" }}>Id</TableCell>
            <TableCell sx={{ color: "white" }}>Description</TableCell>
            <TableCell sx={{ color: "white" }}>Qty</TableCell>
            <TableCell sx={{ color: "white" }}>Price</TableCell>
            <TableCell sx={{ color: "white" }}>Total</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((item, i) => (
            <TableRow key={i}>
                <TableCell>{item.id}</TableCell>
              <TableCell>{item.description}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>{`${currencySymbol}${parseFloat(item.price).toFixed(2)}`}</TableCell>
              <TableCell>{`${currencySymbol}${(parseFloat(item.quantity) * parseFloat(item.price)).toFixed(2)}`}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Totals */}
      <Box sx={{ textAlign: "right", mt: 4 }}>
        <Typography>Subtotal: {currencySymbol}{subtotal.toFixed(2)}</Typography>
        <Typography>Tax: {currencySymbol}{taxAmount.toFixed(2)}</Typography>
        <Typography>Discount: {currencySymbol}{discount.toFixed(2)}</Typography>
        <Typography variant="h6" sx={{ fontWeight: "bold", mt: 1 }}>
          Total: {currencySymbol}{total.toFixed(2)}
        </Typography>
      </Box>

      {/* Footer */}
      <Typography
        variant="body2"
        sx={{ mt: 6, textAlign: "center", color: "gray" }}
      >
        Thank you for your business!
      </Typography>
    </Box>
  );
}
