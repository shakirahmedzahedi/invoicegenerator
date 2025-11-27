import React from "react";
import { Box, Container, Typography, Grid } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export function FeaturesSection() {
  const features = [
    { text: "No Signup Needed" },
    { text: "Instant PDF Download" },
    { text: "Add Your Logo & Branding" },
    { text: "Multi-Currency & VAT Support" },
    { text: "Email Directly to Clients" },
    { text: "Secure & Private" },
  ];

  return (
    <Box
      sx={{
         backgroundColor: "grey.50",
        py: { xs: 3, md: 5 },
        pt: 2,
        pl: { xs: 2, sm: 3, md: 15, lg: 30, xl: 30 },
        pr: { xs: 2, sm: 3, md: 15, lg: 30, xl: 30 },
        
      }}
    >
     
        <Grid
          container
          spacing={6}
          alignItems="center"
          justifyContent="space-between"
        >
          {/* LEFT SIDE — Text & Features */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: "1.75rem", md: "2.25rem" },
                color: "text.primary",
              }}
            >
              Everything You Need for Simple, Beautiful Invoices
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                mb: 4,
                maxWidth: 500,
                lineHeight: 1.7,
              }}
            >
              Create professional invoices effortlessly — free, private, and
              ready in seconds. Our tool is built for freelancers, small
              businesses, and anyone who wants a faster way to get paid.
            </Typography>

            <Grid container spacing={2}>
              {features.map((feature, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}
                  >
                    <CheckCircleIcon
                      sx={{
                        color: "#4caf50",
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: "1rem",
                        color: "text.primary",
                        fontWeight: 500,
                      }}
                    >
                      {feature.text}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* RIGHT SIDE — Image / Illustration */}
          
        </Grid>
      
    </Box>
  );
}
export default FeaturesSection;