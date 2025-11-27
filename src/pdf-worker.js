import { pdfjs } from "react-pdf";

// ✅ Use local worker (served by your own app, no CDN)
pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL}/pdf.worker.min.mjs`;
