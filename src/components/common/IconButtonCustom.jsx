import { IconButton } from "@mui/material";

export default function IconButtonCustom({ children, color = "default", ...props }) {
  return (
    <IconButton color={color === "error" ? "error" : "default"} {...props}>
      {children}
    </IconButton>
  );
}
