import { Box, Button, Divider, Paper, Stack } from '@mui/material'
import React from 'react'

function Preview() {
  return (
    <>
      <Box component="section">
        <Paper elevation={3} className='m-5 text-center p-5'>
          <h2>Name</h2>
          <h5>Job Titke</h5>
          <p><span>Location</span> | <span>email</span> | <span>Phone</span></p>
          <p>
            <a href="" target='_blank' className='me-1'>GitHub</a>
            <a href="" target='_blank' className='mx-1'>LinkedIn</a>
            <a href="" target='_blank' className='ms-1'>PortFolio</a>
          </p>
          <Divider sx={{fontSize:'25px'}}>Summary</Divider>
          <p style={{textAlign:'justify'}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Cumque tempora neque nam nisi veritatis incidunt ullam repellat molestiae, ab provident et aliquam rerum. Rerum eligendi, illo mollitia a fugit doloribus.
          Nulla tempore magni, placeat, numquam non nam at assumenda, quia aut ipsum officia soluta deleniti? Quam, asperiores amet provident dignissimos doloremque voluptate voluptates ullam aliquam sint, dicta reiciendis rem nisi.</p>
          <Divider sx={{fontSize:'25px'}}>Education</Divider>
          <h5>Course</h5>
          <p><span>College</span> | <span>University</span> | <span>Year</span></p>
          <Divider sx={{fontSize:'25px'}}>Work Experience</Divider>
          <h5>Job Type</h5>
          <p><span>company</span> | <span>Location</span> | <span>Duration</span></p>
          <Divider sx={{fontSize:'25px'}}>Skills</Divider>
          <Stack direction={'row'} justifyContent={'space-evenly'} sx={{flexWrap:'wrap',gap:'10px',my:2}}>
            {/* duplicated */}
            <Button variant='contained'>Node</Button>
          </Stack>

        </Paper>
      </Box>
    </>
  )
}

export default Preview