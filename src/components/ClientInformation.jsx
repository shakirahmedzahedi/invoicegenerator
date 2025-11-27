import { Grid, Typography, Box } from "@mui/material";
import TextFieldInput from "./common/TextfieldInput";
import PaperCard from "./common/PaperCard";

export default function ClientInformation({ clientInfo, updateClientInfo }) {
  return (
    <PaperCard >
      <Typography color="primary" variant="h6" gutterBottom>
        2. Client Information
      </Typography>

      <Grid container spacing={2} pt={7} >
        <Grid size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="Client Name"
            value={clientInfo.name}
            onChange={(e) => updateClientInfo("name", e.target.value)}
          />
       </Grid> 
        <Grid size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="Email"
            type="email"
            value={clientInfo.email}
            onChange={(e) => updateClientInfo("email", e.target.value)}
          />
          </Grid> 
         
         <Grid size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="Phone"
            type="tel"
            value={clientInfo.phone}
            onChange={(e) => updateClientInfo("phone", e.target.value)}
          />
          </Grid> 
          </Grid> 

          <Grid container spacing={2} mt={1.5} sx={{ width: '100%' }}>
                <Grid size={{ xs: 12, sm: 4, md:4 }}> 
                    <TextFieldInput
                      label="Address"
                      value={clientInfo.address}
                      onChange={(e) => updateClientInfo("address", e.target.value)}
                     />
                   </Grid>
                   <Grid size={{ xs: 12, sm: 4, md:4 }}> 
                    <TextFieldInput
                      label="PostCode"
                      value={clientInfo.postCode}
                      onChange={(e) => updateClientInfo("postCode", e.target.value)}
                     />
                   </Grid>
                   <Grid size={{ xs: 12, sm: 4, md:4 }} > 
                    <TextFieldInput
                      label="City"
                      value={clientInfo.city}
                      onChange={(e) => updateClientInfo("city", e.target.value)}
                     />
                   </Grid>
                   </Grid>
       
    </PaperCard>

  );
}
