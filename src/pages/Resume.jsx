import React from 'react'
import { FaFileAlt } from 'react-icons/fa'
import { IoDownload } from 'react-icons/io5'
import { Link } from 'react-router-dom'


function Resume() {
  return (
    <div className='my-5 '>
      <h1 className='text-center'>Create a Job -Winning Resume in Minutes</h1>
      <div className="container my-5">
        <div className="row justify-content-center g-5">
          
          <div className="col-md-4 rounded p-5 shadow text-center ">
            <FaFileAlt className='fs-1 text-primary mb-3'/>
            <h4>Add Your Information</h4>
            <p>Add pre-written examples to each section</p>
            <h5>step1</h5>
          </div>
          <div className="col-md-4 rounded p-5 shadow text-center">
            <IoDownload className='fs-1 text-primary mb-3 text-danger'/>
            <h4>Download Your Resume</h4>
            <p>Download and start applying</p>
            <h5>step2</h5>
          </div>
          
          <div className="text-center mt-5">
          <Link to={"/UserForm"} className='btn text-light px-4 py-2' style={{ backgroundColor: 'purple' }}>
            LET'S START
          </Link>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Resume