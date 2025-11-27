import { TextField, MenuItem } from "@mui/material";

export default function SelectInput({ label, value, onChange, options, ...props }) {
  return (
    <TextField
      select
      label={label}
      size="small"
      value={value}
      onChange={onChange}
      fullWidth
      {...props}
    >
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </TextField>
  );
}
