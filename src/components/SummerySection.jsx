import { Typography, Grid } from "@mui/material";
import PaperCard from "./common/PaperCard";

export default function SummarySection({ subtotal, tax, discount, total, currencySymbol }) {
  return (
    <PaperCard>
      <Typography variant="h2" gutterBottom>
        Summary
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Typography variant="body1">Subtotal:</Typography>
        </Grid>
        <Grid item xs={6} textAlign="right">
          <Typography variant="body1">
            {currencySymbol} {subtotal.toFixed(2)}
          </Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="body1">Tax:</Typography>
        </Grid>
        <Grid item xs={6} textAlign="right">
          <Typography variant="body1">
            {currencySymbol} {tax.toFixed(2)}
          </Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="body1">Discount:</Typography>
        </Grid>
        <Grid item xs={6} textAlign="right">
          <Typography variant="body1">
            - {currencySymbol} {discount.toFixed(2)}
          </Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="h6" fontWeight="bold">
            Total:
          </Typography>
        </Grid>
        <Grid item xs={6} textAlign="right">
          <Typography variant="h6" fontWeight="bold">
            {currencySymbol} {total.toFixed(2)}
          </Typography>
        </Grid>
      </Grid>
    </PaperCard>
  );
}
