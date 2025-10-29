import React, { useEffect } from "react";
import { Box, Typography, Grid, Paper, Avatar, Button } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaChalkboardTeacher, FaFlask, FaBook, FaUsers, FaUtensils, FaWifi, FaDumbbell, FaMedkit } from "react-icons/fa";

const mainFacilities = [
  { title: "Modern Classrooms", desc: "Smart boards, digital resources.", icon: <FaChalkboardTeacher size={40} color="#FF8C00" /> },
  { title: "Advanced Labs", desc: "Simulation and practical training.", icon: <FaFlask size={40} color="#FF8C00" /> },
  { title: "Library", desc: "Books, journals, and e-resources.", icon: <FaBook size={40} color="#FF8C00" /> },
  { title: "Auditorium", desc: "State-of-the-art events space.", icon: <FaUsers size={40} color="#FF8C00" /> },
  { title: "Hostel & Dining", desc: "Comfortable rooms & healthy meals.", icon: <FaUtensils size={40} color="#FF8C00" /> },
];

const extraAmenities = [
  { title: "WiFi", desc: "High-speed internet across campus.", icon: <FaWifi size={30} color="#002147" /> },
  { title: "Gym & Sports", desc: "Fitness & recreation facilities.", icon: <FaDumbbell size={30} color="#002147" /> },
  { title: "Medical Facility", desc: "On-campus medical support.", icon: <FaMedkit size={30} color="#002147" /> },
];

const testimonials = [
  { name: "Amit Sharma", role: "Alumni", feedback: "The campus facilities are world-class and foster creativity." },
  { name: "Pooja Singh", role: "Current Student", feedback: "State-of-the-art labs and classrooms make learning enjoyable." },
  { name: "Ravi Kumar", role: "Alumni", feedback: "Library and research facilities helped me excel in my career." },
];

const FacilitiesPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <Box sx={{ background: "#f0f4f8" }}>
      {/* Hero Section */}
      <Box
        sx={{
          py: 12,
          backgroundImage: 'url(https://www.railtransexpo.com/2023/12/indian-railways-unveils-ambitious-plan-to-procure-trains-at-1-lakh-crore.html)',
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, textShadow: "2px 2px 8px rgba(0,0,0,0.6)" }}>
          Explore Our World-Class Facilities
        </Typography>
        <Typography sx={{ maxWidth: 700, mx: "auto", fontSize: "1.2rem", textShadow: "1px 1px 6px rgba(0,0,0,0.5)" }}>
          IRITM provides a premium learning environment with top-notch infrastructure, research labs, and campus amenities to nurture future leaders.
        </Typography>
      </Box>

      {/* Main Facilities */}
      <Box sx={{ py: 10, maxWidth: 1200, mx: "auto" }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 6, textAlign: "center" }}>
          Featured Facilities
        </Typography>
        <Grid container spacing={4}>
          {mainFacilities.map((facility, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx} data-aos="fade-up">
              <Paper
                sx={{
                  p: 5,
                  borderRadius: 3,
                  textAlign: "center",
                  background: "rgba(255,255,255,0.95)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s",
                  "&:hover": { transform: "translateY(-10px)" },
                }}
              >
                <Box sx={{ mb: 3 }}>{facility.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "#ff8c00" }}>
                  {facility.title}
                </Typography>
                <Typography sx={{ color: "text.secondary" }}>{facility.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Extra Amenities */}
      <Box sx={{ py: 10, background: "#e8f0fe" }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 6, textAlign: "center", color: "#002147" }}>
          Additional Amenities
        </Typography>
        <Grid container spacing={4} sx={{ maxWidth: 1100, mx: "auto" }}>
          {extraAmenities.map((item, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx} data-aos="zoom-in">
              <Paper
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: "center",
                  background: "rgba(255,255,255,0.95)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                  "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
                }}
              >
                <Box sx={{ mb: 2 }}>{item.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "#ff8c00" }}>
                  {item.title}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: "0.95rem" }}>{item.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Testimonials */}
      <Box sx={{ py: 10, maxWidth: 1000, mx: "auto" }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 6, textAlign: "center" }}>
          What Our Students Say
        </Typography>
        <Grid container spacing={4}>
          {testimonials.map((t, idx) => (
            <Grid item xs={12} md={4} key={idx} data-aos="fade-up">
              <Paper
                sx={{
                  p: 5,
                  borderRadius: 3,
                  textAlign: "center",
                  background: "rgba(255,255,255,0.95)",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                }}
              >
                <Avatar sx={{ width: 80, height: 80, mb: 2, mx: "auto", bgcolor: "#FF8C00" }}>
                  {t.name.charAt(0)}
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  {t.name}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontStyle: "italic", fontSize: "0.95rem" }}>
                  "{t.feedback}"
                </Typography>
                <Typography sx={{ mt: 1, color: "text.secondary", fontSize: "0.85rem" }}>{t.role}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CTA */}
      <Box sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h5" sx={{ mb: 4 }}>
          Want to Experience Our Campus First-Hand?
        </Typography>
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(90deg,#FF8C00,#e67600)",
            "&:hover": { background: "linear-gradient(90deg,#e67600,#FF8C00)" },
            borderRadius: "30px",
            px: 5,
            py: 1.5,
          }}
        >
          Discover Now
        </Button>
      </Box>
    </Box>
  );
};

export default FacilitiesPage;
