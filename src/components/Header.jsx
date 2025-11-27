import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Container,
    ListItemButton
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../assets/zerobill_logo.png"; // Adjust the path as necessary
import { Link as RouterLink } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Templates", path: "/templates" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ]

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "white",
        color: "text.primary",
        borderBottom: "1px solid #e0e0e0",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
          {/* ✅ Left side — Logo */}
          <Typography
            
            sx={{
              fontWeight: 700,
              letterSpacing: 0.5,
              cursor: "pointer",
            }}
          >
   <RouterLink to="/">
     <Box
       component="img"
       src={logo} // Replace with your logo path
       alt="FreeInvoice Logo"
       sx={{ height: 60, mr: 1 }} // Adjust size and spacing as needed
     />
   </RouterLink>
          </Typography>

          {/* ✅ Right side — Navbar (Desktop) */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                color="inherit"
                component={RouterLink}
                to={item.path}
                sx={{
                  textTransform: "none",
                  fontWeight: 500,
                  "&:hover": { color: "primary.main" },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* ✅ Mobile Menu Button */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" } }}
            color="inherit"
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      {/* ✅ Mobile Drawer */}
      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 220 }} role="presentation" onClick={toggleDrawer(false)}>
          <List>
            {navItems.map((item) => (
              <ListItem button key={item.label}>
                <ListItemButton component={RouterLink} to={item.path}>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: "1rem",
                    fontWeight: 500,
                  }}
                />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
