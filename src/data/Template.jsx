import SwedishTemplate from "../components/template/SwedishTemplate";
import InvoiceTemplate from "../components/template/InvoiceTemplate"; 
import InvoiceTemplate1 from "../components/template/InvoiceTemplate1";
import BasicTemplate from "../components/template/BasicTemplate";

export const TEMPLATES = [
  { label: "Basic Template", value: "basic", component: BasicTemplate },
  { label: "Swedish Template", value: "swedish", component: SwedishTemplate },
  { label: "Classic Template", value: "classic", component: InvoiceTemplate },
  { label: "Modern Template", value: "modern", component: InvoiceTemplate1 },
];