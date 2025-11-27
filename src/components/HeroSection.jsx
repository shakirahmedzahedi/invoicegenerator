import React from "react";
import { Box, Grid, Typography, Button, Container } from "@mui/material";
import heroLaptop from "../assets/labtop.png"; // ✅ adjust the path
import{Link as RouterLink} from "react-router-dom";

export default function HeroSection() {
  return (
    
    <Box
      sx={{
        backgroundColor: "grey.100",
        px: { xs: 2, sm: 3, md: 15, lg: 30, xl: 30  },
        display: "flex",
        alignItems: "left",
        minHeight: { md: "40vh" },
        borderTop: "1px solid",
        borderColor: "divider",
      }}
     
    >
      
        <Grid
          container
          spacing={2}
          alignItems="center"
          justifyContent="space-around"
          
        >
          {/* ✅ LEFT SIDE — TEXT */}
          

          {/* ✅ RIGHT SIDE — IMAGE */}
          <Grid
            size={{ xs: 12, md: 6 }}
           
            sx={{
              display: "flex",
              justifyContent: { xs: "center", md: "flex-end" },
              alignItems: "center",
              mt: { xs: 4, md: 0 },
            }}
          >
           <Box
              component="img"
              src={heroLaptop}
              alt="Laptop displaying invoice"
              sx={{
                width: { xs: "100%", sm: "80%", md: "90%" },
                maxWidth: 520,
                height: "auto",
               
              }}
            />
          </Grid>



          <Grid size={{ xs: 12, md: 6 }} >
            <Box >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 1,
                  fontSize: { xs: "2rem", md: "3rem" },
                  lineHeight: 1.2,
                }}
              >
                Create Free Professional Invoices — Instantly
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  mb: 4,
                  lineHeight: 1.7,
                  fontSize: { xs: "1rem", md: "1.1rem" },
                }}
              >
                No signup required. Generate, customize, and download your
                invoice as a PDF in seconds. Designed for freelancers and
                small businesses who value simplicity and speed.
              </Typography>

              <Button
                variant="contained"
                color="primary"
                size="large"
                component={RouterLink} 
                to="/invoice"
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontSize: "1rem",
                  fontWeight: 600,
                }}
              >
                Create My Free Invoice
              </Button>

              <Typography
                variant="body2"
                sx={{ mt: 3, color: "text.secondary" }}
              >
                ⭐ Trusted by 100,000+ freelancers and small businesses worldwide
              </Typography>
            </Box>
          </Grid>
        </Grid>
      
    </Box>
    
  );
}
