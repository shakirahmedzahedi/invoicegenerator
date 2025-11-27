import { Paper, Box } from "@mui/material";

export default function PaperCard({ children, sx }) {
  return (
    <Paper sx={{  backgroundColor:"info.dark",p: 2, mb: 3, borderRadius: 1,  ...sx  }}>
      {children}
    </Paper>
  );
}
