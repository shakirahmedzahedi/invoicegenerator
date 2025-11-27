import { createTheme } from "@mui/material/styles";

export const InvoiceTheme = createTheme({
  typography: {
    fontFamily: "'Roboto', sans-serif",
    h6: {
      fontSize: "1rem",
    },
    body1: {
      fontSize: ".7rem",
      
    },
    body2: {
      fontSize: ".9rem",
    },
    subtitle1: {
        fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
        fontWeight: 500,
        fontSize: "1.1rem",
        lineHeight: 1.5,
        letterSpacing: "0.01338em"
  },
  subtitle2: {
        fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
        fontWeight: 400,
        fontSize: ".91rem",
        lineHeight: 1.3,
        letterSpacing: "0.00338em"
  },
  }
});