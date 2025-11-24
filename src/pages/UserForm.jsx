import React from 'react'
import UserInputs from '../components/UserInputs'
import Preview from '../components/Preview'

function UserForm() {
  const [resumeDetailes,setResumeDetailes] = React.useState({
      fullName : "",
      jobTitle : "",
      location : "",
      email : "",
      phone : "",
      github : "",
      linkedin : "",
      portfolio : "",
      course : "",
      college : "",
      university : "",
      passoutYear : "",
      jobType : "",
      company : "",
      cLocation : "",
      duration : "",
      skills : [],
      summary : ""
    })
  return (
    <>
    <div className="row container">
      <div className="col-md-6">
        <UserInputs resumeDetailes={resumeDetailes} setResumeDetailes={setResumeDetailes}/>
      </div>
      <div className="col-md-6">
        {
          resumeDetailes.fullName &&
          <Preview resumeDetailes={resumeDetailes}/>}
      </div>
    </div>
    </>
  )
}

export default UserForm