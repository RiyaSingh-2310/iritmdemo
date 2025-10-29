import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper, Snackbar, Alert } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import SubjectIcon from "@mui/icons-material/Subject";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError({ ...error, [e.target.name]: "" });
  };

  const validate = () => {
    let tempError = {};
    if (!formData.name) tempError.name = "Name is required";
    if (!formData.email) tempError.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempError.email = "Email is invalid";
    if (!formData.subject) tempError.subject = "Subject is required";
    if (!formData.message) tempError.message = "Message is required";
    setError(tempError);
    return Object.keys(tempError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form Data:", formData);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  };

  return (
    <Box
      sx={{
        py: 12,
        backgroundImage: 'url(https://www.alamy.com/stock-photo/indian-railways-logo.html)',
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)", // dark overlay
          zIndex: 1,
        },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, mb: 10, color: "#fff", textAlign: "center" }}
        >
          Contact Us
        </Typography>

        <Paper
          sx={{
            maxWidth: 700,
            mx: "auto",
            p: { xs: 4, md: 6 },
            borderRadius: 4,
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            backdropFilter: "blur(6px)",
            background: "rgba(255,255,255,0.9)",
          }}
        >
          <Box
            component="form"
            sx={{ display: "flex", flexDirection: "column", gap: 3 }}
            onSubmit={handleSubmit}
          >
            <TextField
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              error={!!error.name}
              helperText={error.name}
              InputProps={{ startAdornment: <PersonIcon sx={{ mr: 1, color: "#FF8C00" }} /> }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#FF8C00" },
                  "&.Mui-focused fieldset": { borderColor: "#FF8C00" },
                },
              }}
            />

            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              error={!!error.email}
              helperText={error.email}
              InputProps={{ startAdornment: <EmailIcon sx={{ mr: 1, color: "#FF8C00" }} /> }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#FF8C00" },
                  "&.Mui-focused fieldset": { borderColor: "#FF8C00" },
                },
              }}
            />

            <TextField
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              fullWidth
              error={!!error.subject}
              helperText={error.subject}
              InputProps={{ startAdornment: <SubjectIcon sx={{ mr: 1, color: "#FF8C00" }} /> }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#FF8C00" },
                  "&.Mui-focused fieldset": { borderColor: "#FF8C00" },
                },
              }}
            />

            <TextField
              label="Message"
              name="message"
              multiline
              rows={5}
              value={formData.message}
              onChange={handleChange}
              fullWidth
              error={!!error.message}
              helperText={error.message}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#FF8C00" },
                  "&.Mui-focused fieldset": { borderColor: "#FF8C00" },
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{
                background: "linear-gradient(90deg,#FF8C00,#e67600)",
                "&:hover": { background: "linear-gradient(90deg,#e67600,#FF8C00)" },
                borderRadius: "30px",
                px: 6,
                py: 1.8,
                fontWeight: 700,
                fontSize: "1rem",
                alignSelf: "center",
                mt: 2,
                boxShadow: "0 6px 20px rgba(255,140,0,0.4)",
              }}
            >
              Send Message
            </Button>
          </Box>
        </Paper>

        <Snackbar
          open={success}
          autoHideDuration={4000}
          onClose={() => setSuccess(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert onClose={() => setSuccess(false)} severity="success" sx={{ width: "100%" }}>
            Your message has been sent successfully!
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
};

export default ContactPage;
