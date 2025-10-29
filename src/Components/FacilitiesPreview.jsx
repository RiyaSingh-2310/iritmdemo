import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";

const FacilitiesPreview = () => {
  return (
    <Box sx={{ py: 10, background: "#f0f4f8" }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, color: "#002147", mb: 5, textAlign: "center" }}
      >
        Facilities
      </Typography>
      <Grid container spacing={4} sx={{ maxWidth: 1100, mx: "auto" }}>
        {[
          { title: "Modern Classrooms" },
          { title: "Advanced Labs" },
          { title: "Library" },
        ].map((item, idx) => (
          <Grid item xs={12} sm={4} key={idx}>
            <Paper
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 3,
                background: "#ffffff",
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#ff8c00" }}>
                {item.title}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FacilitiesPreview;
