import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Divider,
  Link as MuiLink,
} from "@mui/material";
import { Facebook, Twitter, LinkedIn, GitHub } from "@mui/icons-material";
import { Link } from "react-router-dom";

 function Footer() {
  return (
     
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.100",
        pt: 6,
        pl: { xs: 2, sm: 3, md: 15, lg: 30, xl: 30 },
        pr: { xs: 2, sm: 3, md: 15, lg: 30, xl: 30 },
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      
        <Grid container spacing={2} justifyContent={"space-between"}>
          {/* Company Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "primary.main", mb: 1 }}
            >
              InvoiceGen
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Generate professional invoices instantly. Customize, preview, and
              download with ease.
            </Typography>

            <Box>
              <IconButton
                size="small"
                color="primary"
                href="https://facebook.com"
                target="_blank"
              >
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                color="primary"
                href="https://twitter.com"
                target="_blank"
              >
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                color="primary"
                href="https://linkedin.com"
                target="_blank"
              >
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                color="primary"
                href="https://github.com"
                target="_blank"
              >
                <GitHub fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <MuiLink
                component={Link}
                to="/"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                Home
              </MuiLink>
              <MuiLink
                component={Link}
                to="/templates"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                Templates
              </MuiLink>
              <MuiLink
                component={Link}
                to="/invoice"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                Create Invoice
              </MuiLink>
              <MuiLink
                component={Link}
                to="/contact"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                Contact
              </MuiLink>
            </Box>
          </Grid>

          {/* Resources */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
            >
              Resources
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <MuiLink
                href="#"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                Help Center
              </MuiLink>
              <MuiLink
                href="#"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                Documentation
              </MuiLink>
              <MuiLink
                href="/privacy"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                Privacy Policy
              </MuiLink>
              <MuiLink
                href="#"
                color="text.secondary"
                underline="none"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                FAQs
              </MuiLink>
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, mb: 1, color: "text.primary" }}
            >
              Contact Us
            </Typography>
            <Typography variant="body2" color="text.secondary">
              support@invoicegen.com
            </Typography>
            <Typography variant="body2" color="text.secondary">
              +1 (555) 123-4567
            </Typography>
            <Typography variant="body2" color="text.secondary">
              123 Invoice St, New York, USA
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Bottom Footer Text */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} InvoiceGen. All rights reserved.
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: { xs: 1, sm: 0 } }}
          >
            Made with ❤️ using React & MUI
          </Typography>
        </Box>
      
    </Box>
    
  );
}
export default Footer;
