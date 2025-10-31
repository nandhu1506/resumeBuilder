import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { purple } from '@mui/material/colors';
import { Tooltip } from '@mui/material';
import { Link } from 'react-router-dom';

function Header() {
    const aboutus="At Resume Builder, we help individuals create professional, ATS-friendly resumes effortlessly. Our platform is designed to simplify the job application process by providing easy-to-use templates, personalized suggestions, and modern design options tailored to every career stage.Whether you’re a fresh graduate entering the job market or an experienced professional looking to advance your career, our mission is to help you showcase your skills and achievements effectively.We believe a great resume opens doors — and with our smart builder, you can create one in minutes, not hours."
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'purple'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <img width={'40px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQufS70hj8RecdNq3Zx4UsqqZnEZNWNEKK0TQ&s" alt="logo" />
          </IconButton>
          <Typography variant="" component="" sx={{ flexGrow: 1 }} className='fs-5'>
            <Link to={'/'} className='text-light text-decoration-none'>rBuilder</Link>
          </Typography>
          <Tooltip title={aboutus}><Button color="inherit">About US</Button></Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header