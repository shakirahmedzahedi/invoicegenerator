import { TextField } from "@mui/material";

export default function TextFieldInput({ label, value, onChange, type = "text", ...props }) {
  return (
    <TextField
      label={label}
      size="small"
      type={type}
      value={value}
      onChange={onChange}
      variant="outlined"
      
      sx={{ width: '100%' }}
      InputProps={{
    sx: {
      backgroundColor: "white",
      
    },
  }}
      {...props}
    />
  );
}
