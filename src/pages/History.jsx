import { Stack } from '@mui/material'
import React from 'react'
import { MdDelete } from 'react-icons/md'
import { Link } from 'react-router-dom'

function History() {
  return (
    <div>
      <h1 className="text-center my-5">Downloaded Resume History</h1>
      <Link to={'/resume'} className='float-end mx-5' style={{marginTop:'-80px'}}>Back</Link>
      <Stack direction={'row'} sx={{flexWrap:'wrap',gap:'10px',m:5}}>
        <div className="shadow p-5 text-center rounded">
          <div className="d-flex mb-2 text-align-center">
            <h5>Review At : date&Time</h5>
            <button className='btn text-danger fs-4'><MdDelete/></button>
          </div>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQufS70hj8RecdNq3Zx4UsqqZnEZNWNEKK0TQ&s" alt="resume" />
        </div>
      </Stack>
    </div>
  )
}

export default History