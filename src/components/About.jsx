import { Container, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Container id="about" sx={{ py: 10 }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          About Me
        </Typography>
        <Typography color="text.secondary" maxWidth="md">
          I’m a Computer Science student at the University of Ilorin and a frontend developer with hands-on experience building
          responsive web applications using React, JavaScript, Material UI, and Bootstrap. I’ve worked on real-world projects
          like Plutospace and Mazaways and I’m actively seeking remote roles and internships.
        </Typography>
      </motion.div>
    </Container>
  );
}
