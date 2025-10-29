import React from 'react'
import { Layout, Row, Col } from 'antd'
import { Box, Typography, Link, Divider } from '@mui/material'

const { Footer } = Layout

const FooterSection = () => {
  return (
    <Footer
      style={{
        backgroundColor: '#002147', 
        color: '#ffffff',
        padding: '60px 40px 20px',
      }}
    >
      <Row gutter={[32, 32]}>
        {/* About Section */}
        <Col xs={24} sm={12} md={8} lg={8}>
          <Typography variant="h6" sx={{ color: '#FF8C00', fontWeight: 600, mb: 2 }}>
            Indian Railways IRTIM
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.7, opacity: 0.9 }}>
            The Indian Railways Institute of Transport Management (IRITM) is a premier training
            institute committed to developing leadership, innovation, and professional excellence
            in transport and logistics management.
          </Typography>
        </Col>

        {/* Quick Links */}
        <Col xs={12} sm={6} md={4} lg={4}>
          <Typography variant="h6" sx={{ mb: 2, color: '#FF8C00', fontWeight: 600 }}>
            Quick Links
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {['Home', 'About', 'Programs', 'Training', 'Contact'].map((text) => (
              <Link
                key={text}
                href="#"
                underline="none"
                sx={{
                  color: 'white',
                  opacity: 0.8,
                  '&:hover': { color: '#FF8C00', opacity: 1 },
                }}
              >
                {text}
              </Link>
            ))}
          </Box>
        </Col>

        {/* Contact Info */}
        <Col xs={12} sm={6} md={4} lg={4}>
          <Typography variant="h6" sx={{ mb: 2, color: '#FF8C00', fontWeight: 600 }}>
            Contact
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            Indian Railways Institute of Transport Management (IRITM)
            <br />
            P.O. Manaknagar, Lucknow - 226011
            <br />
            Uttar Pradesh, India
          </Typography>
          <Typography variant="body2" sx={{ mt: 1.5, opacity: 0.9 }}>
            📞 +91-522-2450343  
            <br />✉️ iritm@indianrailways.gov.in
          </Typography>
        </Col>
      </Row>

      {/*  Copyright */}
      <Divider sx={{ backgroundColor: '#ffffff33', my: 4 }} />

      <Box sx={{ textAlign: 'center', opacity: 0.8 }}>
        <Typography variant="body2">
          © {new Date().getFullYear()} Indian Railways Institute of Transport Management (IRITM)  
          | All Rights Reserved
        </Typography>
      </Box>
    </Footer>
  )
}

export default FooterSection
