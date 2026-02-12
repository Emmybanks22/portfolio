import { Container, Typography, Card, CardContent, CardActions, Button, Grid } from "@mui/material";
import { motion } from "framer-motion";

const projects = [
  {
    name: "PLUTOSPACE",
    description: "A responsive web platform built with React for managing user interactions and content. Built a full-stack platform that digitizes company ops—think departments like sales, HR, branches, all managed digitally. Streamlined workflows, from creating teams to tracking everything online, turning traditional setups into seamless web-based systems. My role: core development and integration.",
    tech: "React, Material UI",
    // live: "#",
    // github: "#",
  },
  {
    name: "Mazaways Delivery Website",
    description: "A delivery service website with a modern UI and responsive design.Created a dual-sided delivery app—drivers sign up on one portal to grab gigs, customers on the other to request rides or pickups. Real-time matching, user-friendly sign-ups, and smooth ordering flow. I handled the frontend logic.",
    tech: "React, Material UI",
    // live: "#",
    // github: "#",
  },
];

export default function Projects() {
  return (
    <Container id="projects" sx={{ py: 10 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Projects
      </Typography>
      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid item xs={12} md={6} key={project.name}>
            <motion.div whileHover={{ y: -5 }}>
              <Card elevation={3}>
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {project.name}
                  </Typography>
                  <Typography color="text.secondary" sx={{ my: 1 }}>
                    {project.description}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Tech:</strong> {project.tech}
                  </Typography>
                </CardContent>
                {/* <CardActions>
                  <Button size="small" href={project.live} target="_blank">
                    Live
                  </Button>
                  {project.github && (
                    <Button size="small" href={project.github} target="_blank">
                      GitHub
                    </Button>
                  )}
                </CardActions> */}
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
