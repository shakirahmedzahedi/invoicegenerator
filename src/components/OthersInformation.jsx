
import React from 'react'
import { Grid, Typography, Box } from "@mui/material";
import TextFieldInput from "./common/TextfieldInput";
import PaperCard from "./common/PaperCard";

const OthersInformation = ({otherInfo, updateOtherInfo}) => {
  return (
    <PaperCard >
      <Typography color="primary" variant="h6" gutterBottom>
        6. Others Information
      </Typography>

      <Grid container spacing={2} pt={2} >
        <Grid size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="IBAN/BankgiroNr"
            value={otherInfo.bankAccountNo}
            onChange={(e) => updateOtherInfo("bankAccountNo", e.target.value)}
          />
       </Grid> 
        <Grid size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="website"
            value={otherInfo.website}
            onChange={(e) => updateOtherInfo("website", e.target.value)}
          />
          </Grid> 
         
         <Grid size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="Additional Information"
            value={otherInfo.additionalInfo}
            onChange={(e) => updateOtherInfo("additionalInfo", e.target.value)}
          />
          </Grid> 
          </Grid> 
        </PaperCard>
  )
}

export default OthersInformation