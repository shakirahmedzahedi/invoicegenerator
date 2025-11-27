import { Grid, Typography } from "@mui/material";
import PaperCard from "./common/PaperCard";
import TextFieldInput from "./common/TextfieldInput"
import SelectInput from "./common/SelectInput";

export default function TaxDiscountSetting({
  taxRate,
  setTaxRate,
  taxIncluded,
  setTaxIncluded,
  discount,
  setDiscount,
}) {
  return (
    <PaperCard sx={{pb:1}} >
      <Typography color="primary" variant="h6" gutterBottom>
        4. Tax & Discount Section
      </Typography>
      <Grid  container spacing={3} mt={2}>
        <Grid size={{ xs: 12, sm: 6, md:4 }}>
          <TextFieldInput
            label="Tax Rate (%)"
            type="number"
            value={taxRate}
            onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md:4 }}>
          <SelectInput
            label="Tax Application"
            value={taxIncluded ? "included" : "excluded"}
            onChange={(e) => setTaxIncluded(e.target.value === "included")}
            options={[
              { value: "excluded", label: "Tax Excluded (Not in price)" },
              { value: "included", label: "Tax Included (In price)" },
            ]}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md:4 }}>
          <TextFieldInput
            label="Discount (%)"
            type="number"
            value={discount}
            onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
          />
        </Grid>
      </Grid>
    </PaperCard>
  );
}
