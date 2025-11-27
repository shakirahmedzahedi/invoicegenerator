import React, { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  useMediaQuery,
} from "@mui/material";
import { ThemeProvider, useTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import { downloadPDF } from "./utils/PdfUtils";
import InvoiceTemplate from "./template/InvoiceTemplate";
import InvoiceTemplate1 from "./template/InvoiceTemplate1";
import SwedishTemplate from "./template/SwedishTemplate";   
import { InvoiceTheme } from "../theme/InvoiceTheme";
import { TEMPLATES } from "../data/Template";

export default function InvoicePreview({ data }) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  console.log(data);

  // Dynamically adjust the invoice scale based on window width
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1600) setScale(1);
      else if (width >= 1300) setScale(0.9);
      else if (width >= 1100) setScale(0.8);
      else if (width >= 900) setScale(0.7);
      else if (width >= 700) setScale(0.6);
      else setScale(0.5);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const SelectedTemplateComponent = TEMPLATES.find((t) => t.value === data.selectTemplate.selected)?.component;
  
  const handlePreview = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleDownload = async () => {
    setOpen(true);
    await new Promise((resolve) => setTimeout(resolve, 400)); // wait for render
    await downloadPDF();
  };

  return (
    <>
      <Box display="flex" gap={2} mt={3}>
        <Button variant="contained" color="primary" onClick={handlePreview}>
          Preview Invoice
        </Button>
        <Button variant="outlined" color="secondary" onClick={handleDownload}>
          Download PDF
        </Button>
      </Box>

      <Dialog
        open={open}
        onClose={handleClose}
        fullScreen={fullScreen}
        fullWidth
        maxWidth="xl"
        scroll="paper"
        PaperProps={{
          sx: {
            bgcolor: "#f4f4f4",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            bgcolor: theme.palette.primary.main,
            color: "white",
            py: 1.5,
          }}
        >
          Invoice Preview
          <IconButton onClick={handleClose} sx={{ color: "white" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            height: "90vh",
            overflowY: "auto",
            py: 3,
          }}
        >
          <Box
            sx={{
              transform: `scale(${scale})`,
              transformOrigin: "top center",
              transition: "transform 0.2s ease-in-out",
              width: "894px", // A4 width in px
              minHeight: "1123px",
              bgcolor: "white",
              boxShadow: 3,
              borderRadius: 2,
            }}
            id="invoice-template"
          >
            <ThemeProvider theme={InvoiceTheme}>
             {/*  <InvoiceTemplate1 data={data} /> */}
              {SelectedTemplateComponent && <SelectedTemplateComponent data={data} />}
            </ThemeProvider>
          </Box>
            
        </DialogContent>
      </Dialog>
    </>
  );
}
