import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";

const AboutPreview = () => {
  return (
    <Box
      sx={{
        py: 10,
        background: "linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%)",
      }}
    >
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
    </Box>
  );
};

export default AboutPreview;
