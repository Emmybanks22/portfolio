import { Container, Typography, Stack, Button } from "@mui/material";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <Container id="contact" sx={{ py: 10, textAlign: "center" }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Contact Me
        </Typography>
        <Typography color="text.secondary" mb={3}>
          I’m open to remote jobs, internships, and collaborations.
        </Typography>
        <Typography mb={2}>📧 Email: emmanuelbankole772@gmail.com</Typography>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button variant="outlined" href="https://github.com/Emmybanks22" target="_blank">
            GitHub
          </Button>
          <Button variant="outlined" href="https://www.linkedin.com/in/emmanuel-ewi-03149a280" target="_blank">
            LinkedIn
          </Button>
        </Stack>
      </motion.div>
    </Container>
  );
}
