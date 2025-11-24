import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      {/*landing section */}
      <div style={{ height: '90vh', backgroundImage: 'url("https://media.istockphoto.com/id/1987101391/photo/team-of-happy-entrepreneurs-talking-on-a-meeting-in-the-office.jpg?s=612x612&w=0&k=20&c=4EvDnzPmKA8dKsSqSCOPR0B2DCbH8oRtO0S3MqGDTp4=")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }} className='d-flex justify-content-center align-items-center'>
        <div className='row container-fluid'>
          <div className="col-md-4"></div>
          <div className="col-md-4 rounded shadow p-5 text-dark" style={{ backgroundColor: 'rgb(225,225,225,0.6' }}>
            <h3>Designed to get hired.
              Your skills, your story,
              your next job - all in one.
            </h3>
            <Link to={'/resume'} className='btn text-light' style={{ backgroundColor: 'purple' }}>Make Your Resume</Link>
          </div>
          <div className="col-md-4"></div>
        </div>
      </div>
      {/*Tools*/}
      <div className="container">
        <h1 className="text-center my-5">Tools</h1>
        <div className="row align-items-center">
          <div className="col-md-5 m-5">
            <h5>Resume</h5>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h5>Cover Letter</h5>
            <p>Easily write professional cover letter.</p>
            <h5>Jobs</h5>
            <p>Automatically receive new and relevent job postings.</p>
            <h5>Applications</h5>
            <p>Effortlessely manage and track your job applications in an organized manner.</p>
          </div>
          <div className="col-md-6">
            <img src="https://resumekraft.com/wp-content/uploads/edd/2019/03/clean-resume-with-icons-1000x750.jpg" alt="" className="w-75" />
          </div>
        </div>
      </div>
      {/*pics*/}
      <div style={{ height: '80vh', backgroundImage: 'url("https://www.shutterstock.com/image-photo/man-business-people-discussion-meeting-600nw-2560835243.jpg")', backgroundSize: 'cover', backgroundPosition: 'top', backgroundAttachment: 'fixed' }}>
      </div>
      {/* Testimonial */}
      <div className="container">
        <h1 className="text-center my-5">Testimony</h1>
        <div className="row align-items-center">
          <div className="col-md-5 m-5">
            <h5>Trusted by Professionals</h5>
            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.
            </p>
            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.
            </p>
            <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className="col-md-6">
            <div className="row">
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
            </div>
            <div className="row">
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
            </div>
            <div className="row">
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
            </div>
            <div className="row">
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
              <div className="col-md-3">
                <img className='w-100' src="https://passport-photo.online/images/cms/prepare_light_b364e3ec37.webp?quality=80&format=webp&width=1920" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home