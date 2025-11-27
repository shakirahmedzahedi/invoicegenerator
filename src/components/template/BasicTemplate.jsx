import React from 'react'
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
import { CURRENCIES } from '../../data/currencies';

const BasicTemplate = ({ data }) => {
    const {
        basicInfo,
        companyInfo,
        clientInfo,
        items,
        subtotal,
        taxAmount,
        discount,
        total,
        OtherInfo,
    } = data || {};

    const parts = total.toString().split(".");
    const currencySymbol = CURRENCIES.find((c) => c.value === basicInfo.currency)?.symbol || "$";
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
                    {companyInfo?.logo ? (
                        <img
                            src={companyInfo.logo}
                            alt="Company Logo"
                            style={{ width: 100, height: "auto", marginBottom: 8 }}
                        />
                    ) :
                        (<Typography variant="h6" fontWeight="bold">
                            {companyInfo?.name || "Your Business Name"}
                        </Typography>)
                    }
                </Box>
                {/* <Box sx={{ pt: 6, mb: 4 }}>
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
        </Box> */}

                {/* Invoice Info */}
                <Box textAlign="left" sx={{ pt: 2 }}>
                    <Typography variant="h5" fontWeight="bold" color="text.secondary">
                        Invoice
                    </Typography>
                    <Typography variant="subtitle2" fontWeight="bold" sx={{ mt: 2 }}>
                        Issue Date: &nbsp;{data?.issueDate || new Date().toLocaleDateString()}
                    </Typography>
                    <Typography variant="subtitle2" fontWeight="bold">
                        Invoice No: &nbsp;{basicInfo?.invoiceNo || "—"}
                    </Typography>
                </Box>
            </Box>

            <Box sx={{ border: "1px solid #837d7dff", mb: 2, p: 2, backgroundColor: "#f5f5f5" }}>
                <Grid container spacing={2} >
                    <Grid size={{ xs: 6, sm: 6, md: 6 }} sx={{ textAlign: "left" }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                            From:
                        </Typography>

                        <Typography variant="subtitle2">
                            {companyInfo?.name || ""}
                        </Typography>
                        <Typography variant="subtitle2">
                            {companyInfo?.address || ""}
                        </Typography>
                        <Typography variant="subtitle2">
                            {companyInfo?.postCode || ""}&nbsp;
                            {companyInfo?.city || ""}
                        </Typography>
                        <Typography variant="subtitle2">
                            {companyInfo?.email || ""}
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 6, sm: 6, md: 6 }} sx={{ textAlign: "left", pl: 20 }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                            To:
                        </Typography>
                        <Typography variant="subtitle2">
                            {clientInfo?.name || ""}
                        </Typography>
                        <Typography variant="subtitle2">
                            {clientInfo?.address || ""}
                        </Typography>
                        <Typography variant="subtitle2">
                            {clientInfo?.postCode || ""}&nbsp;
                            {clientInfo?.city || ""}
                        </Typography>
                        <Typography variant="subtitle2">
                            {clientInfo?.email || ""}
                        </Typography>
                    </Grid>
                </Grid>
            </Box>


            {/* ITEM TABLE */}
            <Table
                sx={{
                    mb: 1,
                    border: "1px solid rgba(0, 0, 0, 0.5)",
                    borderCollapse: "collapse",
                    /* borderRadius: 1,
                    overflow: "hidden", */
                    "& th, & td": {
                         border: "1px solid rgba(0,0,0,0.5)",
                       /*  borderBottom: "none", */
                        padding: "6px 8px",
                        fontSize: "0.9rem",
                    },
                    "& th": {
                        
                        backgroundColor: "rgba(0, 0, 0, 0.04)",
                        fontWeight: 600,
                    },
                    /* "& .MuiTableRow-root:not(:last-child)": {
                        borderBottom: "4px solid transparent",
                    }, */
                }}
                size="small"
            >
                <TableHead>
                    <TableRow>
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
                <Typography variant="h6" fontWeight={"bold"}>
                    Subtotal: {currencySymbol}&nbsp;
                    {(subtotal || 0).toFixed(2)}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography variant="h6" fontWeight={"bold"}>
                    Tax: {currencySymbol}&nbsp;
                    {(taxAmount || 0).toFixed(2)}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography variant="h6" fontWeight={"bold"}>
                    Discount: {currencySymbol}&nbsp;
                    {(discount || 0).toFixed(2)}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography variant="h5" fontWeight="bold">
                    Total Due:&nbsp;&nbsp;&nbsp; {currencySymbol}&nbsp;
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
                    <Grid size={{ xs: 3, sm: 3, md: 3 }}>
                        <Typography variant="body1" sx={{ color: "black", fontWeight: "bold" }}>
                            Company Name
                        </Typography>

                        <Typography variant="body1" sx={{ mt: 0.5, color: "black", fontWeight: "normal" }}>
                            {companyInfo?.name || "Huge Bostäder AB"}
                        </Typography>

                    </Grid>
                    <Grid size={{ xs: 3, sm: 3, md: 3 }}>
                        <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
                            Adress
                        </Typography>

                        <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "normal" }}>
                            {companyInfo?.address || ""}
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "normal" }}>
                            {companyInfo?.postCode || ""}&nbsp;&nbsp;
                            {companyInfo?.city || ""}
                        </Typography>


                    </Grid>
                    <Grid size={{ xs: 3, sm: 3, md: 3 }}>
                        <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
                            Webbplats
                        </Typography>

                        <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "normal" }}>
                            {companyInfo?.address || "hugebostader.se"}

                        </Typography>

                    </Grid>
                    <Grid size={{ xs: 3, sm: 3, md: 3 }}>
                       
                        <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
                            Account No: &nbsp;{OtherInfo?.bankAccountNo | ""}
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 0.5, color: "black", fontWeight: "bold" }}>
                            Bank Name: &nbsp;{OtherInfo?.bankName | ""}
                        </Typography>


                    </Grid>

                </Grid>
            </Box>
            {/* BANKGIRO SECTION - FIXED */}


            {/* FOOTER */}
            <Box
                sx={{
                    mt: 8,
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

export default BasicTemplate