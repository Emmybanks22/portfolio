import { Container, Typography, Chip, Stack } from "@mui/material";
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Material UI",
    "Bootstrap",
    "Git",
    "GitHub",
    "Responsive Design",
  ];

  return (
    <Container id="skills" sx={{ py: 10 }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Skills
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {skills.map((skill) => (
            <Chip key={skill} label={skill} sx={{ mb: 1 }} />
          ))}
        </Stack>
      </motion.div>
    </Container>
  );
}
