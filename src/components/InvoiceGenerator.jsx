import { Button, Stack } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { createInvoicePDF } from "./utils/PdfUtils";

export default function InvoiceGenerator({ data, downloadJSON }) {
  const handleDownloadPDF = () => {
    createInvoicePDF(data);
  };

  return (
    <Stack direction="row" spacing={2} justifyContent="flex-end" mt={3}>
      <Button
        variant="contained"
        color="primary"
        startIcon={<PictureAsPdfIcon />}
        onClick={handleDownloadPDF}
      >
        Download PDF
      </Button>
      <Button
        variant="outlined"
        color="secondary"
        startIcon={<FileDownloadIcon />}
        onClick={downloadJSON}
      >
        Export JSON
      </Button>
    </Stack>
  );
}
