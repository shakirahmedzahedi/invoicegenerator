import React from 'react'
import { Grid, TextField,Typography } from "@mui/material";
import PaperCard from "./common/PaperCard";
import SelectInput from "./common/SelectInput";
import TextFieldInput from "./common/TextfieldInput";
import { TEMPLATES } from '../data/Template';

const SelectTemplate = ({selectTemplate, updateSelectedTemplete}) => {
  return (
    <PaperCard sx={{pb:3}}>
    <Typography color="primary" variant="h6" gutterBottom>
      7. Select Template
      </Typography>
    <Grid container spacing={2} mt={2}>
        {/* 🔹 Currency Selector */}
        <Grid size={{ xs: 12, sm: 6, md:4 }}>
          <SelectInput
            label="Select Template"
            value={selectTemplate.selected}
            onChange={(e) => updateSelectedTemplete("selected",e.target.value)}
            options={TEMPLATES}
          />
        </Grid>
        </Grid>
        </PaperCard>
  )
}

export default SelectTemplate