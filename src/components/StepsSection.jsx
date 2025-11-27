import React from "react";
import { Box, Container, Grid, Typography, Paper } from "@mui/material";
import EditNoteIcon from "@mui/icons-material/EditNote";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import PaperCard from "./common/PaperCard";

export default function StepsSection() {
  const steps = [
    {
      icon: <EditNoteIcon sx={{ fontSize: 48, color: "primary.main" }} />,
      title: "1. Enter Your Details",
      description:
        "Add your business and client information — name, address, and contact details.",
    },
    {
      icon: <AddShoppingCartIcon sx={{ fontSize: 48, color: "primary.main" }} />,
      title: "2. Add Items & Taxes",
      description:
        "List your products or services. Totals and taxes are calculated automatically.",
    },
    {
      icon: <PictureAsPdfIcon sx={{ fontSize: 48, color: "primary.main" }} />,
      title: "3. Download or Email PDF",
      description:
        "Get a professional, ready-to-send invoice in seconds. Download or email instantly.",
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 3, md: 5 },
        px: { xs: 2, sm: 3, md: 15, lg: 30, xl: 30  },
        backgroundColor: "#f8fafcff",
        textAlign: "left",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: { xs: 4, md: 6 },
          color: "text.primary",
        }}
      >
        Create an Invoice in 3 Simple Steps
      </Typography>

      <Grid
        container
        spacing={{ xs: 3, sm: 3, md: 3 }}
        justifyContent="space-between"
        alignItems="stretch"
        
      >
        {steps.map((step, index) => (
          <Grid
            size={{ xs: 12, sm: 6, md:4 }}
            key={index}
            sx={{ display: "flex", justifyContent: "space-around" }}
          >
            <PaperCard
              elevation={3}
              sx={{
                p:2,
                height: "100%",
                borderRadius: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "0.3s",
                width: "100%",
                maxWidth: {sm:290, md:290, lg:290, xl:400},
                "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
              }}
            >
              <Box sx={{ mb: 2 }}>{step.icon}</Box>
              <Typography
                variant="h6"
                sx={{
                  mb: 1,
                  color: "text.primary",
                  flexGrow: 0,
                  textAlign: "center",
                }}
              >
                {step.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.6,
                  wordBreak: "break-word",
                  textAlign: "center",
                  whiteSpace: "normal",
                }}
              >
                {step.description}
              </Typography>
            </PaperCard>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
