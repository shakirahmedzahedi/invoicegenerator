import { Grid, Typography, Button, Box, Paper, TextField} from "@mui/material";
import TextFieldInput from "./common/TextfieldInput";
import PaperCard from "./common/PaperCard";

export default function CompanyInformation({
  companyInfo,
  updateCompanyInfo,
  handleLogoUpload,
  removeLogo,
}) {
  return (
    <PaperCard>
      <Typography color="primary" variant="h6" gutterBottom>
        1. Company Information
      </Typography>
      <Box mb={3}>
        {companyInfo.logo ? (
          <Box display="flex" alignItems="center" gap={2}>
            <img
              src={companyInfo.logo}
              alt="Logo"
              style={{ height: 80, borderRadius: 8, border: "1px solid #ddd" }}
            />
            <Button variant="outlined" color="error" onClick={removeLogo}>
              Remove Logo
            </Button>
          </Box>
        ) : (
          <Button variant="outlined" component="label">
            Upload Logo
            <input type="file" hidden accept="image/*" onChange={handleLogoUpload} />
          </Button>
        )}
      </Box>

        
       <Grid container spacing={2} >
        <Grid size={{ xs: 12, sm: 4, md:4 }} > 
           <TextFieldInput
            label="Company Name"
            value={companyInfo.name}
            onChange={(e) => updateCompanyInfo("name", e.target.value)}
          /> 

       </Grid>
        <Grid size={{ xs: 12, sm: 4, md:4 }} >
          <TextFieldInput
            label="Email"
            type="email"
            value={companyInfo.email}
            onChange={(e) => updateCompanyInfo("email", e.target.value)}
           /> 
          </Grid> 
      
        <Grid  size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="Phone"
            type="tel"
            value={companyInfo.phone}
            onChange={(e) => updateCompanyInfo("phone", e.target.value)}
           /> 
        </Grid>
      </Grid> 
      

      <Grid container spacing={2} mt={1.5} sx={{ width: '100%' }}>
      <Grid size={{ xs: 12, sm: 4, md:4 }}> 
          <TextFieldInput
            label="Address"
            value={companyInfo.address}
            onChange={(e) => updateCompanyInfo("address", e.target.value)}
           />
         </Grid>
         <Grid size={{ xs: 12, sm: 4, md:4 }}> 
          <TextFieldInput
            label="PostCode"
            value={companyInfo.postCode}
            onChange={(e) => updateCompanyInfo("postCode", e.target.value)}
           />
         </Grid>
         <Grid size={{ xs: 12, sm: 4, md:4 }} > 
          <TextFieldInput
            label="City"
            value={companyInfo.city}
            onChange={(e) => updateCompanyInfo("city", e.target.value)}
           />
         </Grid>
         </Grid>
    </PaperCard>
  );
}
