import { useState } from "react";
import { Container,Box, Grid, Select} from "@mui/material";
import CurrencySelector from "./BasicInfo";
import TaxDiscountSettings from "./TexDiscountSetting";
import CompanyInformation from "./CompanyInformation";
import ClientInformation from "./ClientInformation";
import ItemsList from "./ItemsList";
import Summary from "./SummerySection";
import InvoiceGenerator from "./InvoiceGenerator";
import InvoicePreview from "./InvoicePreview";
import { CURRENCIES } from "../data/currencies";
import InvoiceTemplate from "./template/InvoiceTemplate";
import BasicInfo from "./BasicInfo";
import Testting from "./Testting";
import TestingOne from "./TestingOne";
import OthersInformation from "./OthersInformation";
import SelectTemplate from "./SelectTemplate";

export default function ItemManager() {
  // 🔹 State
  const [currency, setCurrency] = useState("USD");
  const [taxRate, setTaxRate] = useState(10);
  const [taxIncluded, setTaxIncluded] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [items, setItems] = useState([{ id: '', description: '', quantity: '', price: ''  }]);
  const [selectTemplate, setSelectTemplate] = useState({
    selected: "swedish",
  });
  const [basicInfo, setBasicInfo] = useState({
    currency: "USD",
    invoiceNo: "",
    dueDate: null,
  });
  const [companyInfo, setCompanyInfo] = useState({
    name: "",
    email: "",
    address: "",
    postCode: "",
    city: "",
    phone: "",
    logo: null,
  });
  const [clientInfo, setClientInfo] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    postCode: "",
    city: "",
  });

  const [OtherInfo, setOtherInfo] = useState({
    bankAccountNo: "7888",
    website: "",
    additionalInfo: "",
    
  });


   const updateSelectedTemplete = (field, value) =>{
setSelectTemplate((prev) => ({ ...prev, [field]: value }));
console.log(selectTemplate);

  }
  const updateOtherInfo = (field, value) =>{
setOtherInfo((prev) => ({ ...prev, [field]: value }));

  }

  const updateBasicInfo = (field, value) =>{
setBasicInfo((prev) => ({ ...prev, [field]: value }));
setCurrency(basicInfo.currency)

  }
    
  // 🔹 Company & Client Info Handlers
  const updateCompanyInfo = (field, value) =>
    setCompanyInfo((prev) => ({ ...prev, [field]: value }));

  const updateClientInfo = (field, value) =>
    setClientInfo((prev) => ({ ...prev, [field]: value }));

  // 🔹 Items Handlers
  const updateItem = (index, field, value) =>
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );

  const removeItem = (index) => setItems((prev) => prev.filter((_, i) => i !== index));
  const addItem = () =>
    setItems((prev) => [...prev, { id: '', description: '', quantity: '', price: ''  }]);

  // 🔹 Logo Upload / Remove
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => updateCompanyInfo("logo", event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => updateCompanyInfo("logo", null);

  // 🔹 Calculations
  const subtotal = items.reduce((sum, item) => {
      const quantity = parseFloat(item.quantity) || 0;
      const price = parseFloat(item.price) || 0;
      return sum + (quantity * price);
    }, 0);
  let taxableAmount = subtotal;
    let taxAmount = 0;
    let discountAmount = (subtotal * (parseFloat(discount) || 0)) / 100;
    
    if (taxIncluded) {
      taxAmount = (subtotal / (1 + taxRate / 100)) * (taxRate / 100);
    } else {
      taxableAmount = subtotal - discountAmount;
      taxAmount = (taxableAmount * (parseFloat(taxRate) || 0)) / 100;
    }

    const total = taxIncluded 
      ? subtotal - discountAmount 
      : subtotal - discountAmount + taxAmount;
  const currencySymbol = CURRENCIES.find((c) => c.label === currency)?.symbol || "$";


  // 🔹 Data for Preview / PDF
  const data = {
    basicInfo,
    companyInfo,
    clientInfo,
    OtherInfo,
    selectTemplate,
    items,
    subtotal,
    taxAmount,
    discount: discountAmount,
    total,
    currencySymbol,
  };

  return (
    <Box  sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 3, md: 5, lg: 25, xl: 25},
        backgroundColor: "#f9fafb",
        textAlign: "left",
      }}>
  {/* --- Company & Client --- */}
  <Grid container spacing={2}>
  <Grid size={{ xs: 12, sm: 6, md:6 }}>
    <CompanyInformation
      companyInfo={companyInfo}
      updateCompanyInfo={updateCompanyInfo}
      handleLogoUpload={handleLogoUpload}
      removeLogo={removeLogo}
    />
    
  </Grid>

  <Grid size={{ xs: 12, sm: 6, md:6 }}>
    <ClientInformation
      clientInfo={clientInfo}
      updateClientInfo={updateClientInfo}
    />
    
  </Grid>
</Grid>



  {/* --- Currency & Tax Settings --- */}
  <Grid container spacing={2} sx={{ mt: 3 }}>
    <Grid size={{ xs: 12, sm: 6, md:6 }}>
      <BasicInfo 
        basicInfo={basicInfo}
        updateBasicInfo={updateBasicInfo}
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6, md:6 }}>
      <TaxDiscountSettings
        taxRate={taxRate}
        setTaxRate={setTaxRate}
        taxIncluded={taxIncluded}
        setTaxIncluded={setTaxIncluded}
        discount={discount}
        setDiscount={setDiscount}
      />
    </Grid>
  </Grid>

  {/* --- Items List --- */}
  <Grid container spacing={2} sx={{ mt: 3 }}>
    <Grid item xs={12}>
      <ItemsList
        items={items}
        updateItem={updateItem}
        removeItem={removeItem}
        addItem={addItem}
      />
    </Grid>
  </Grid>
  {/* --- Others Settings --- */}
  <Grid container spacing={2} sx={{ mt: 3 }}>
    <Grid size={{ xs: 12, sm: 6, md:6 }}>
      <OthersInformation
        otherInfo={OtherInfo}
        updateOtherInfo={updateOtherInfo}
      />
    </Grid>
    <Grid size={{ xs: 12, sm: 6, md:6 }}>
      <SelectTemplate
        selectTemplate={selectTemplate}
        updateSelectedTemplete={updateSelectedTemplete}
      />
    </Grid>
  </Grid>

  {/* --- Invoice Preview --- */}
  <Grid container spacing={2} sx={{ mt: 3 }}>
    <Grid item xs={12}>
      <InvoicePreview data={data} />
    </Grid>
  </Grid>
</Box>
  );
}
