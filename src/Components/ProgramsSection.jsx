import React from 'react'
import { Box, Typography, Grid, Card, CardMedia, CardContent } from '@mui/material'

const programs = [
  {
    title: 'Transport Management',
    desc: 'Advanced modules in multimodal logistics, freight planning, and digital transformation.',
    img: '/path/to/train1.jpg',
  },
  {
    title: 'Railway Operations',
    desc: 'Professional courses on safety, timetabling, and control systems.',
    img: '/path/to/train2.jpg',
  },
  {
    title: 'Leadership & Innovation',
    desc: 'Leadership development programs for future railway visionaries.',
    img: '/path/to/train3.jpg',
  },
]

const ProgramsSection = () => {
  return (
    <Box sx={{ py: 10, px: { xs: 3, md: 8 }, background: '#f8faff' }}>
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: 800, color: '#002147', mb: 6 }}
        data-aos="fade-up"
      >
        Our Training Programs
      </Typography>

      <Grid container spacing={4}>
        {programs.map((p, i) => (
          <Grid item xs={12} md={4} key={i} data-aos="fade-up" data-aos-delay={i * 150}>
            <Card
              sx={{
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 35px rgba(0,0,0,0.12)' },
              }}
            >
              <CardMedia component="img" height="220" image={p.img} alt={p.title} />
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  {p.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {p.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default ProgramsSection
