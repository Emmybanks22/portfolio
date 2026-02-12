import { Container, Typography, Button, Box } from "@mui/material";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <Container sx={{ py: 12, textAlign: "center" }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Hi, I'm <span style={{ color: "#1976d2" }}>Ewi Emmanuel</span>
        </Typography>
        <Typography variant="h6" color="text.secondary" maxWidth="sm" mx="auto">
          Frontend Developer specializing in building modern, responsive web applications using React and Material UI.
        </Typography>
        <Box mt={4}>
          <Button variant="contained" size="large" href="#projects">
            View My Work
          </Button>
        </Box>
      </motion.div>
    </Container>
  );
}
