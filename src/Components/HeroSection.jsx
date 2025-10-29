import React from 'react'
import { Box, Typography, Button } from '@mui/material'
import { keyframes } from '@emotion/react'
import { Grid } from 'antd'

const { useBreakpoint } = Grid

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0px); }
`

const HeroSection = () => {
  const screens = useBreakpoint()

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        minHeight: screens.xs ? '80vh' : '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'white',
        overflow: 'hidden',
        background: `rgba(0,0,0,0.8)`,
        // background: `linear-gradient(135deg, #001a3d 0%, #002d60 50%, #003d88 100%)`,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: "url('https://iritm.indianrailways.gov.in/Picture1.51f68e1d6aea218f.png') center/cover no-repeat",
          opacity: 0.2,
        }}
      />

      <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 900, px: 3 }}>
        <Typography
          variant={screens.xs ? 'h4' : 'h2'}
          sx={{
            fontWeight: 800,
            letterSpacing: 0.5,
            mb: 2,
            background: 'linear-gradient(to right, #FF8C00, #FFD580)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Shaping the Future of Railway Excellence
        </Typography>
        <Typography
          variant={screens.xs ? 'body1' : 'h6'}
          sx={{ mb: 4, opacity: 0.9 }}
        >
          Empowering professionals through world-class training, innovation, and
          leadership at the Indian Railways Institute of Transport Management.
        </Typography>
        <Button
          variant="contained"
          size="large"
          sx={{
            px: 5,
            py: 1.5,
            fontWeight: 600,
            borderRadius: '40px',
            background: 'linear-gradient(90deg,#FF8C00,#e67600)',
            '&:hover': { background: 'linear-gradient(90deg,#e67600,#FF8C00)' },
            animation: `${float} 3s ease-in-out infinite`,
          }}
        >
          Explore Programs
        </Button>
      </Box>
    </Box>
  )
}

export default HeroSection
