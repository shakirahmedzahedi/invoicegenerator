import { Grid, Typography, Box } from "@mui/material";
import { Add, Delete } from "@mui/icons-material";
import PaperCard from "./common/PaperCard";
import TextFieldInput from "./common/TextfieldInput";
import ButtonPrimary from "./common/ButtonPrimary";
import IconButtonCustom from "./common/IconButtonCustom";

export default function ItemsList({ items, updateItem, removeItem, addItem }) {
  return (
    <PaperCard>
      <Typography color="primary" variant="h6"  gutterBottom>
        5. Items List
      </Typography>

      {items.map((item, index) => (
        <Box key={index} mb={3} p={2} border="1px solid #07a953ff" borderRadius={2}>
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 6, sm: 2 }}>
              <TextFieldInput
                label="id"
                value={item.id}
                onChange={(e) => updateItem(index, "id", e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 2 }}>
              <TextFieldInput
                label="description"
                value={item.description}
                onChange={(e) => updateItem(index, "description", e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 2 }}>
              <TextFieldInput
                label="Quantity"
                type="number"
                value={item.quantity}
                onChange={(e) => updateItem(index, "quantity", e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 2 }}>
              <TextFieldInput
                label="Price"
                type="number"
                value={item.price}
                onChange={(e) => updateItem(index, "price", e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 2 }}>
              <TextFieldInput
                label="Total"
                type="number"
                value={(item.quantity * item.price).toFixed(2)}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 2 }} textAlign="center">
              <IconButtonCustom color="error" onClick={() => removeItem(index)}>
                <Delete />
              </IconButtonCustom>
            </Grid>
          </Grid>
        </Box>
      ))}

      <ButtonPrimary startIcon={<Add />} onClick={addItem}>
        Add Item
      </ButtonPrimary>
    </PaperCard>
  );
}
