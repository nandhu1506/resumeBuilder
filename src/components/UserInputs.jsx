import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { TextField } from '@mui/material';
import { FaXmark } from 'react-icons/fa6';

const steps = ['Basic Information', 'Contact Details', 'Educational Details', 'Work Experirence', 'Skils & Certifications', 'Review & Submit'];

function UserInputs() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});
  const skillSuggestionArray = ['Communication','Leadership']

  const totalSteps = () => {
    return steps.length;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
        // find the first step that has been completed
        steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  const handleComplete = () => {
    setCompleted({
      ...completed,
      [activeStep]: true,
    });
    handleNext();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  const renderStepContent = (stepCount) => {
    switch (stepCount) {
      case 0: return (
        <div>
          <h3>Personel Details</h3>
          <div className="p-3 row">
            <TextField id="standard-basic-name" label="Full Name" variant="standard" />
            <TextField id="standard-basic-job" label="Job Title" variant="standard" />
            <TextField id="standard-basic-location" label="Location" variant="standard" />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h3>Contact Details</h3>
          <div className='row p-3'>
            <TextField id="standard-basic-mail" label="E-mail" variant="standard" />
            <TextField id="standard-basic-phone" label="Phone Number" variant="standard" />
            <TextField id="standard-basic-github" label="GitHub Profile Link" variant="standard" />
            <TextField id="standard-basic-linkedin" label="Linkedin Profile Link" variant="standard" />
            <TextField id="standard-basic-portfolio" label="Portfolio Link" variant="standard" />
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h3>Educational Details</h3>
          <div className="p-3 row">
            <TextField id="standard-basic-course" label="Course Name" variant="standard" />
            <TextField id="standard-basic-college" label="College Name" variant="standard" />
            <TextField id="standard-basic-universtiy" label="University" variant="standard" />
            <TextField id="standard-basic-passsout" label="Year of Passout" variant="standard" />
          </div>
        </div>
      )
      case 3: return (
        <div>
          <h3>Work Experience</h3>
          <div className="p-3 row">
            <TextField id="standard-basic-job" label="Job or Internship" variant="standard" />
            <TextField id="standard-basic-company" label="Company Name" variant="standard" />
            <TextField id="standard-basic-company-loc" label="Company Location" variant="standard" />
            <TextField id="standard-basic-duration" label="Duration" variant="standard" />
          </div>
        </div>
      )
      case 4: return (
        <div>
          <h3>Skills</h3>
          <div className="d-flex justify-content-between align-items-center p-3">
            <input type="text" placeholder='Add Skill' className="form-control" />
            <Button variant='text'>Add</Button>
          </div>
          <h5>Suggestions :</h5>
          <div className="d-flex flex-wrap justify-content-between p-3">
            {
              skillSuggestionArray.map(item=>(
                <Button id={item} variant='outlined' className='my-1'>{item}</Button>
              ))
            }
          </div>
          <h5>Added Skills :</h5>
          <div className='d-flex flex-wrap justify-content-between p-3'>
            {/* duplicated according to input skill*/}
            <Button id='' variant='contained' className='my-1'>Node JS<FaXmark className='ms-1'/></Button>
          </div>
        </div>
      )
      case 5: return (
        <div>
          <h3>Summary</h3>
          <div className="p-3 row">
            <TextField id="standard-basic-summary" label="Write a short summary of yourself" multiline rows={10} defaultValue={"Highly motivated and detail-oriented Full Stack Developer with a strong foundation in front-end and back-end technologies. Skilled in designing, developing, and deploying dynamic, responsive, and user-centric web applications. Proficient in HTML, CSS, JavaScript, React.js, Node.js, Express.js, and SQL/NoSQL databases, with hands-on experience in RESTful API integration and version control (Git/GitHub). Adept at problem-solving, debugging, and writing clean, maintainable code. Passionate about building efficient solutions that enhance user experience and business performance. Eager to contribute to a collaborative development team and grow within modern web ecosystems."} variant="standard" />
          </div>
        </div>
      )
    }
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper nonLinear activeStep={activeStep}>
        {steps.map((label, index) => (
          <Step key={label} completed={completed[index]}>
            <StepButton color="inherit" onClick={handleStep(index)}>
              {label}
            </StepButton>
          </Step>
        ))}
      </Stepper>
      <div>
        {allStepsCompleted() ? (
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
            <Typography sx={{ mt: 2, mb: 1, py: 1 }}>
              Step {activeStep + 1}
            </Typography>


            {/*Detail View */}
            <Box>
              {renderStepContent(activeStep)}
            </Box>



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
              <Button onClick={handleNext} sx={{ mr: 1 }}>
                Next
              </Button>
              {activeStep !== steps.length &&
                (completed[activeStep] ? (
                  <Typography variant="caption" sx={{ display: 'inline-block' }}>
                    Step {activeStep + 1} already completed
                  </Typography>
                ) : (
                  <Button onClick={handleComplete}>
                    {completedSteps() === totalSteps() - 1
                      ? 'Finish'
                      : 'Complete Step'}
                  </Button>
                ))}
            </Box>
          </React.Fragment>
        )}
      </div>
    </Box>
  );
}

export default UserInputs