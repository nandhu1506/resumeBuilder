import React, { useEffect, useState } from 'react'
import { FaBackward, FaFileDownload } from 'react-icons/fa'
import { IoReload } from 'react-icons/io5'
import Preview from '../components/Preview'
import { Link, useParams } from 'react-router-dom'
import { viewResumeAPI,addHistoryAPI } from '../services/allAPI'
import Edit from '../components/Edit'

function ViewResume() {
const {id} = useParams()
const [resumeDetailes,setResumeDetailes] =useState({})
console.log(resumeDetailes)
useEffect(()=>{
  getResumeDetailes(),[]
})

const getResumeDetailes = async ()=>{
  const result =await viewResumeAPI(id)
  if(result.status==200){
    setResumeDetailes(result.data)
  }
}



  return (
    <div className="container">
        <div className="row my-5">
            <div className="col-md-2"></div>
            <div className="col-md-8">
                <div className="d-flex justify-content-center mb-4">
                    <button className='btn text-danger fs-2 me-2'><FaFileDownload/></button>
                    <Edit resumeDetailes={resumeDetailes} setResumeDetailes={setResumeDetailes}/>
                    <button className='btn text-success fs-2 me-2'><IoReload/></button>
                    <Link to={'/resume'} className='btn text-primary fs-2 me-2'><FaBackward/></Link>
                </div>
                <Preview resumeDetailes={{resumeDetailes}}/>
            </div>
            <div className='col-md-2'></div>
        </div>
    </div>
  )
}

export default ViewResume