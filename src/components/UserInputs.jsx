import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { TextField } from '@mui/material';
import { FaXmark } from 'react-icons/fa6';
import { data, useNavigate } from 'react-router-dom';
import { addResumeAPI } from '../services/allAPI';
import { resume } from 'react-dom/server';
import StepLabel from '@mui/material/StepLabel';

const steps = ['Basic Information', 'Contact Details', 'Educational Details', 'Work Experirence', 'Skils & Certifications', 'Review & Submit'];

function UserInputs({resumeDetailes,setResumeDetailes}) {

  
  const skillSuggestionArray = ['Communication','Leadership','Node JS','React','Mongo DB','SQL']

  const skillRef = React.useRef()
 

  console.log(resumeDetailes);
  
  const handleAddResume  = async ()=>{
    const {fullName,jobTitle,location} = resumeDetailes
    if(!fullName || !jobTitle || !location){
      alert("Please fill the form completely")
    }else{
      console.log("api call");
      try{
        const result = await addResumeAPI(resumeDetailes)
        console.log(result);
        if(result.status==201){
          alert("Resume Added Successfully!!!")
          const{id} = result.data
          // navigate to view page : resume/:id/view
          navigate(`/resume/${id}/view`)
        }
      }catch(err){
        console.log(err);
      }
    }
  }

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderStepContent = (stepCount) => {
    switch (stepCount) {
      case 0: return (
        <div>
          <h3>Personel Details</h3>
          <div className="p-3 row">
            {/* to get data from text field use onchange event to bind with state and spread state & update one field only */}
            <TextField value={resumeDetailes.fullName} onChange={e=>setResumeDetailes({...resumeDetailes,fullName:e.target.value})} id="standard-basic-name" label="Full Name" variant="standard" />
            <TextField value={resumeDetailes.jobTitle} onChange={e=>setResumeDetailes({...resumeDetailes,jobTitle:e.target.value})} id="standard-basic-job" label="Job Title" variant="standard" />
            <TextField value={resumeDetailes.location} onChange={e=>setResumeDetailes({...resumeDetailes,location:e.target.value})} id="standard-basic-location" label="Location" variant="standard" />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <div className='row p-3'>
            <TextField value={resumeDetailes.email} onChange={e=>setResumeDetailes({...resumeDetailes,email:e.target.value})} id="standard-basic-mail" label="E-mail" variant="standard" />
            <TextField value={resumeDetailes.phone} onChange={e=>setResumeDetailes({...resumeDetailes,phone:e.target.value})} id="standard-basic-phone" label="Phone Number" variant="standard" />
            <TextField value={resumeDetailes.github} onChange={e=>setResumeDetailes({...resumeDetailes,github:e.target.value})} id="standard-basic-github" label="GitHub Profile Link" variant="standard" />
            <TextField value={resumeDetailes.linkedin} onChange={e=>setResumeDetailes({...resumeDetailes,linkedin:e.target.value})} id="standard-basic-linkedin" label="Linkedin Profile Link" variant="standard" />
            <TextField value={resumeDetailes.portfolio} onChange={e=>setResumeDetailes({...resumeDetailes,portfolio:e.target.value})} id="standard-basic-portfolio" label="Portfolio Link" variant="standard" />
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h3>Educational Details</h3>
          <div className="p-3 row">
            <TextField value={resumeDetailes.course} onChange={e=>setResumeDetailes({...resumeDetailes,course:e.target.value})} id="standard-basic-course" label="Course Name" variant="standard" />
            <TextField value={resumeDetailes.college} onChange={e=>setResumeDetailes({...resumeDetailes,college:e.target.value})} id="standard-basic-college" label="College Name" variant="standard" />
            <TextField value={resumeDetailes.university} onChange={e=>setResumeDetailes({...resumeDetailes,university:e.target.value})} id="standard-basic-universtiy" label="University" variant="standard" />
            <TextField value={resumeDetailes.passoutYear} onChange={e=>setResumeDetailes({...resumeDetailes,passoutYear:e.target.value})} id="standard-basic-passsout" label="Year of Passout" variant="standard" />
          </div>
        </div>
      )
      case 3: return (
        <div>
          <h3>Work Experience</h3>
          <div className="p-3 row">
            <TextField value={resumeDetailes.jobType} onChange={e=>setResumeDetailes({...resumeDetailes,jobType:e.target.value})} id="standard-basic-job" label="Job or Internship" variant="standard" />
            <TextField value={resumeDetailes.company} onChange={e=>setResumeDetailes({...resumeDetailes,company:e.target.value})} id="standard-basic-company" label="Company Name" variant="standard" />
            <TextField value={resumeDetailes.cLocation} onChange={e=>setResumeDetailes({...resumeDetailes,cLocation:e.target.value})} id="standard-basic-company-loc" label="Company Location" variant="standard" />            <TextField value={resumeDetailes.duration} onChange={e=>setResumeDetailes({...resumeDetailes,duration:e.target.value})} id="standard-basic-duration" label="Duration" variant="standard" />
          </div>
        </div>
      )
      case 4: return (
        <div>
          <h3>Skills</h3>
          <div className="d-flex justify-content-between align-items-center p-3">
            <input ref={skillRef} type="text" placeholder='Add Skill' className="form-control" />
            <Button onClick={()=>addSkill(skillRef.current.value)} variant='text'>Add</Button>
          </div>
          <h5>Suggestions :</h5>
          <div className="d-flex flex-wrap justify-content-between p-3">
            {
              skillSuggestionArray.map(item=>(
                <Button onClick={()=>addSkill(item)} key={item} variant='outlined' className='my-1'>{item}</Button>
              ))
            }
          </div>
          <h5>Added Skills :</h5>
          <div className='d-flex flex-wrap justify-content-between p-3'>
            {/* duplicated according to input skill*/}
            {
              resumeDetailes.skills?.map(item=>(
                <Button onClick={()=>removeSkill(item)} key={item} variant='contained' className='my-1'>{item} <FaXmark className='ms-1'/></Button>
              ))
            }
          </div>
        </div>
      )
      case 5: return (
        <div>
          <h3>Summary</h3>
          <div className="p-3 row">
            <TextField onChange={e=>setResumeDetailes({...resumeDetailes,summary:e.target.value})} id="standard-basic-summary" label="Write a short summary of yourself" multiline rows={10} defaultValue={"Highly motivated and detail-oriented Full Stack Developer with a strong foundation in front-end and back-end technologies. Skilled in designing, developing, and deploying dynamic, responsive, and user-centric web applications. Proficient in HTML, CSS, JavaScript, React.js, Node.js, Express.js, and SQL/NoSQL databases, with hands-on experience in RESTful API integration and version control (Git/GitHub). Adept at problem-solving, debugging, and writing clean, maintainable code. Passionate about building efficient solutions that enhance user experience and business performance. Eager to contribute to a collaborative development team and grow within modern web ecosystems."} variant="standard" />
          </div>
        </div>
      )
    }
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {}; 
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}
            <Box>
                
            </Box>
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <Button onClick={handleNext}>
              {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}
  

//   return (
//     <Box sx={{ width: '100%' }}>
//       <Stepper nonLinear activeStep={activeStep}>
//         {steps.map((label, index) => (
//           <Step key={label} completed={completed[index]}>
//             <StepButton color="inherit" onClick={handleStep(index)}>
//               {label}
//             </StepButton>
//           </Step>
//         ))}
//       </Stepper>
//       <div>
//         {allStepsCompleted() ? (
//           <React.Fragment>
//             <Typography sx={{ mt: 2, mb: 1 }}>
//               All steps completed - you&apos;re finished
//             </Typography>
//             <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
//               <Box sx={{ flex: '1 1 auto' }} />
//               <Button onClick={handleReset}>Reset</Button>
//             </Box>
//           </React.Fragment>
//         ) : (
//           <React.Fragment>
//             <Typography sx={{ mt: 2, mb: 1, py: 1 }}>
//               Step {activeStep + 1}
//             </Typography>


//             {/*Detail View */}
//             <Box>
//               {renderStepContent(activeStep)}
//             </Box>



//             <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
//               <Button
//                 color="inherit"
//                 disabled={activeStep === 0}
//                 onClick={handleBack}
//                 sx={{ mr: 1 }}
//               >
//                 Back
//               </Button>
//               <Box sx={{ flex: '1 1 auto' }} />
//               <Button onClick={handleNext} sx={{ mr: 1 }}>
//                 Next
//               </Button>
//               {activeStep !== steps.length &&
//                 (completed[activeStep] ? (
//                   <Typography variant="caption" sx={{ display: 'inline-block' }}>
//                     Step {activeStep + 1} already completed
//                   </Typography>
//                 ) : (
//                   <Button onClick={handleComplete}>
//                     {completedSteps() === totalSteps() - 1
//                       ? 'Finish'
//                       : 'Complete Step'}
//                   </Button>
//                 ))}
//                 {/* <Box sx={{flex:'1 1 auto'}}/>
//                 {isStepOptional(activeStep)&&(
//                   <Button color="inherit" onClick={handleSkip} sx={{mr:1}}>
//                     Skip
//                   </Button>
//                 )}
//                 {
//                   activeStep === step.length - 1 ?
//                   <Button onClick={handleAddResume}>Finish</Button>:
//                   <Button onClick={handleNext}>Next</Button>
//                 } */}
//             </Box>
//           </React.Fragment>
//         )}
//       </div>
//     </Box>    
//   );
// }

export default UserInputs