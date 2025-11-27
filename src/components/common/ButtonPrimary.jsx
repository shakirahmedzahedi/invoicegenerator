import { Button } from "@mui/material";

export default function ButtonPrimary({ children, variant = "contained", color = "primary", ...props }) {
  return (
    <Button variant={variant} color={color} {...props}>
      {children}
    </Button>
  );
}
