import { Box, Button, Divider, Paper, Stack } from '@mui/material'
import React from 'react'

function Preview({resumeDetailes}) {
  return (
    <>
      <Box component="section">
        <Paper elevation={3} className='m-5 text-center p-5'>
          <h2>{resumeDetailes?.fullName}</h2>
          <h5>{resumeDetailes?.jobTitle}</h5>
          <p><span>{resumeDetailes?.location}</span> | <span>{resumeDetailes?.email}</span> | <span>{resumeDetailes?.phone}</span></p>
          <p>
            <a href={resumeDetailes?.github} target='_blank' className='me-1'>{resumeDetailes?.github}</a>
            <a href={resumeDetailes?.linkedin} target='_blank' className='mx-1'>{resumeDetailes?.linkedin}</a>
            <a href={resumeDetailes?.portfolio} target='_blank' className='ms-1'>{resumeDetailes?.portfolio}</a>
          </p>
          <Divider sx={{fontSize:'25px'}}>Summary</Divider>
          <p style={{textAlign:'justify'}}>{resumeDetailes?.summary}</p>
          <Divider sx={{fontSize:'25px'}}>Education</Divider>
          <h5>{resumeDetailes?.course}</h5>
          <p><span>{resumeDetailes?.college}</span> | <span>{resumeDetailes?.university}</span> | <span>{resumeDetailes?.passoutYear}</span></p>
          <Divider sx={{fontSize:'25px'}}>Work Experience</Divider>
          <h5>{resumeDetailes?.jobType}</h5>
          <p><span>{resumeDetailes?.company}</span> | <span>{resumeDetailes?.cLocation}</span> | <span>{resumeDetailes?.duration}</span></p>
          <Divider sx={{fontSize:'25px'}}>Skills</Divider>
          
          <Stack direction={'row'} justifyContent={'space-evenly'} sx={{flexWrap:'wrap',gap:'10px',my:2}}>
            {/* duplicated */}
            {
              resumeDetailes?.skills?.map(item=>(
              <Button key={item} variant='contained'>{item}</Button>
            ))
            }
          </Stack>

        </Paper>
      </Box>
    </>
  )
}

export default Preview