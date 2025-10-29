import React from "react";
import { Box, Typography, Button, Paper, Grid, Avatar } from "@mui/material";

const AboutSection = () => {
  return (
    <Box
      sx={{
        py: 10,
        background: "linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%)",
      }}
    >
      {/* Main About */}
      <Paper
        data-aos="fade-up"
        elevation={3}
        sx={{
          p: { xs: 4, md: 8 },
          maxWidth: 1100,
          mx: "auto",
          borderRadius: 4,
          backdropFilter: "blur(8px)",
          background: "rgba(255,255,255,0.9)",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 5,
          alignItems: "center",
          mb: 10,
        }}
      >
        <img
          src="/path/to/about-image.jpg"
          alt="IRITM Building"
          style={{
            width: "100%",
            maxWidth: "450px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          }}
        />
        <Box>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, color: "#002147", mb: 2 }}
          >
            About IRITM
          </Typography>
          <Typography sx={{ lineHeight: 1.8, color: "text.secondary", mb: 3 }}>
            Established in Lucknow, IRITM is India’s leading institute for
            transport management, fostering innovation, research, and leadership
            within Indian Railways and the broader logistics industry.
          </Typography>
          <Button
            variant="contained"
            sx={{
              background: "linear-gradient(90deg,#FF8C00,#e67600)",
              "&:hover": { background: "linear-gradient(90deg,#e67600,#FF8C00)" },
              borderRadius: "30px",
              px: 4,
              py: 1.2,
            }}
          >
            Discover More
          </Button>
        </Box>
      </Paper>

      {/* Mission & Vision */}
      <Grid
        container
        spacing={6}
        sx={{ maxWidth: 1100, mx: "auto", mb: 10 }}
      >
        <Grid item xs={12} md={6}>
          <Paper
            data-aos="fade-right"
            sx={{
              p: 5,
              borderRadius: 4,
              background: "rgba(255,255,255,0.9)",
              textAlign: "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 700, color: "#003366", mb: 2 }}
            >
              Our Mission
            </Typography>
            <Typography sx={{ lineHeight: 1.8, color: "text.secondary" }}>
              To train future leaders in transport management, empowering
              innovation, efficiency, and sustainability across Indian Railways.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            data-aos="fade-left"
            sx={{
              p: 5,
              borderRadius: 4,
              background: "rgba(255,255,255,0.9)",
              textAlign: "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 700, color: "#003366", mb: 2 }}
            >
              Our Vision
            </Typography>
            <Typography sx={{ lineHeight: 1.8, color: "text.secondary" }}>
              To be recognized globally for excellence in training, research, and
              leadership in transport and logistics management.
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Achievements */}
      <Box sx={{ maxWidth: 1100, mx: "auto", mb: 10 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: "#002147", mb: 5, textAlign: "center" }}
        >
          Key Achievements
        </Typography>
        <Grid container spacing={4}>
          {[
            { title: "500+ Graduates", desc: "Trained for leadership roles in transport." },
            { title: "20+ Research Projects", desc: "Innovative studies in logistics and rail transport." },
            { title: "National Recognition", desc: "Awards for excellence in training and research." },
            { title: "International Collaborations", desc: "Partnered with top global institutions." },
          ].map((item, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <Paper
                data-aos="zoom-in"
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: "center",
                  background: "rgba(255,255,255,0.95)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, mb: 1, color: "#ff8c00" }}
                >
                  {item.title}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
                  {item.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Leadership / Team */}
      <Box sx={{ maxWidth: 1100, mx: "auto", mb: 10 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: "#002147", mb: 5, textAlign: "center" }}
        >
          Leadership
        </Typography>
        <Grid container spacing={4}>
          {[
            { name: "Dr. R.K. Sharma", role: "Director", img: "/path/to/director.jpg" },
            { name: "Ms. Pooja Singh", role: "Head of Training", img: "/path/to/head-training.jpg" },
            { name: "Mr. Anil Verma", role: "Research Lead", img: "/path/to/research-lead.jpg" },
          ].map((leader, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Paper
                data-aos="fade-up"
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: "center",
                  background: "rgba(255,255,255,0.95)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                }}
              >
                <Avatar
                  src={leader.img}
                  alt={leader.name}
                  sx={{ width: 120, height: 120, mb: 2, mx: "auto" }}
                />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  {leader.name}
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>{leader.role}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default AboutSection;
