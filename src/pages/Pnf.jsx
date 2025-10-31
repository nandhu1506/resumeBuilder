import React from 'react'
import { IoMdArrowBack } from 'react-icons/io'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className='d-flex justify-content-center align-items-center flex-column p-5'>
      <h4>404!</h4>
      <img src="https://media.tenor.com/IHdlTRsmcS4AAAAM/404.gif" className='w-25' alt="page not found" />
      <h3>Page Not Found</h3>
      <p>Sorry We couldn't find the page you're looking for.</p>
      <Link to={'/'} className='btn text-success fw-bolder'><IoMdArrowBack className='me-1'/>Back to Home</Link>
    </div>
  )
}

export default Pnf