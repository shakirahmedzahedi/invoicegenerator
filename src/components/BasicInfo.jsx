import { CURRENCIES } from "../data/currencies";
import { Grid, TextField,Typography } from "@mui/material";
import PaperCard from "./common/PaperCard";
import SelectInput from "./common/SelectInput";
import TextFieldInput from "./common/TextfieldInput";
import DatePicker from "react-datepicker"; 
import "react-datepicker/dist/react-datepicker.css";

function parseDateFromString(value) {
  if (!value) return null;
  if (value instanceof Date) {
    return isNaN(value.getTime()) ? null : value;
  }
  // If ISO or other parseable string:
  const iso = Date.parse(value);
  if (!isNaN(iso)) return new Date(iso);

  // try dd/mm/yyyy
  const parts = String(value).split(/[/\-\.]/); // handle "/", "-" or "."
  if (parts.length === 3) {
    // assume dd/mm/yyyy
    const [d, m, y] = parts.map((p) => parseInt(p, 10));
    if (!isNaN(d) && !isNaN(m) && !isNaN(y)) {
      // months are 0-indexed for Date
      const dt = new Date(y, m - 1, d);
      return isNaN(dt.getTime()) ? null : dt;
    }
  }

  return null;
}

/** Format a Date -> dd/mm/yyyy string */
function formatDateToDDMMYYYY(date) {
  if (!date) return "";
  const d = date.getDate().toString().padStart(2, "0");
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const y = date.getFullYear();
  return `${d}-${m}-${y}`;
}


export default function BasicInfo({ 
  basicInfo,
  updateBasicInfo
 }) {

  const selectedDate = parseDateFromString(basicInfo?.dueDate);

  return (
   <PaperCard sx={{pb:1}}>
    <Typography color="primary" variant="h6" gutterBottom>
      3. Basic Information
      </Typography>

      <Grid container spacing={2} mt={2}>
        {/* 🔹 Currency Selector */}
        <Grid size={{ xs: 12, sm: 6, md:4 }}>
          <SelectInput
            label="Currency"
            value={basicInfo.currency}
            onChange={(e) => updateBasicInfo("currency",e.target.value)}
            options={CURRENCIES}
          />
        </Grid>

        {/* 🔹 Invoice Number */}
        <Grid size={{ xs: 12, sm: 6, md:4 }}>
          <TextFieldInput
            fullWidth
            label="Invoice No."
            value={basicInfo.invoiceNo}
            onChange={(e) => updateBasicInfo("invoiceNo",e.target.value)}
          />
        </Grid>

        {/* 🔹 Due Date Picker */}
        <Grid size={{ xs: 12, sm: 6, md:4 }}>
          <DatePicker
      selected={selectedDate}
      onChange={(date) => {
        // date is a Date or null
        if (date) {
          const formatted = formatDateToDDMMYYYY(date);
          updateBasicInfo("dueDate", formatted); // store string
        } else {
          updateBasicInfo("dueDate", ""); // cleared
        }
      }}
      dateFormat="dd/MM/yyyy"
      customInput={
        <TextField
          size="small"
          fullWidth
          label="Due Date"
          value={basicInfo?.dueDate || ""}
          InputLabelProps={{ shrink: true }}
        />
      }
    />
        </Grid>
      </Grid>
    </PaperCard>
  );
}
