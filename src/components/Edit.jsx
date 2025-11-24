import React, { useRef, useState } from 'react'
import { MdEditDocument } from 'react-icons/md'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 800,
    maxHeight: '80Vh',
    overflowY:'auto',
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};


function Edit({ resumeDetailes, setResumeDetailes }) {
    const skillRef = useRef()
    const [open, setOpen] = useState(false)
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    return (
        <div>
            <button onClick={handleOpen} className='btn text-warning fs-2 me-2'><MdEditDocument /></button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Edit Resume Detailes
                    </Typography>
                    <Box id="modal-modal-description" sx={{ mt: 2 }}>
                        <div>
                            <h3>Personel Details</h3>
                            <div className="p-3 row">                    {/* to get data from text field use onchange event to bind with state and spread state & update one field only */}
                                <TextField value={resumeDetailes.fullName} onChange={e => setResumeDetailes({ ...resumeDetailes, fullName: e.target.value })} id="standard-basic-name" label="Full Name" variant="standard" />
                                <TextField value={resumeDetailes.jobTitle} onChange={e => setResumeDetailes({ ...resumeDetailes, jobTitle: e.target.value })} id="standard-basic-job" label="Job Title" variant="standard" />
                                <TextField value={resumeDetailes.location} onChange={e => setResumeDetailes({ ...resumeDetailes, location: e.target.value })} id="standard-basic-location" label="Location" variant="standard" />
                            </div>
                        </div>
                        <div>
                            <h3>Contact Details</h3>
                            <div className='row p-3'>
                                <TextField value={resumeDetailes.email} onChange={e => setResumeDetailes({ ...resumeDetailes, email: e.target.value })} id="standard-basic-mail" label="E-mail" variant="standard" />
                                <TextField value={resumeDetailes.phone} onChange={e => setResumeDetailes({ ...resumeDetailes, phone: e.target.value })} id="standard-basic-phone" label="Phone Number" variant="standard" />
                                <TextField value={resumeDetailes.github} onChange={e => setResumeDetailes({ ...resumeDetailes, github: e.target.value })} id="standard-basic-github" label="GitHub Profile Link" variant="standard" />
                                <TextField value={resumeDetailes.linkedin} onChange={e => setResumeDetailes({ ...resumeDetailes, linkedin: e.target.value })} id="standard-basic-linkedin" label="Linkedin Profile Link" variant="standard" />
                                <TextField value={resumeDetailes.portfolio} onChange={e => setResumeDetailes({ ...resumeDetailes, portfolio: e.target.value })} id="standard-basic-portfolio" label="Portfolio Link" variant="standard" />
                            </div>
                        </div>

                        <div>
                            <h3>Educational Details</h3>
                            <div className="p-3 row">
                                <TextField value={resumeDetailes.course} onChange={e => setResumeDetailes({ ...resumeDetailes, course: e.target.value })} id="standard-basic-course" label="Course Name" variant="standard" />
                                <TextField value={resumeDetailes.college} onChange={e => setResumeDetailes({ ...resumeDetailes, college: e.target.value })} id="standard-basic-college" label="College Name" variant="standard" />
                                <TextField value={resumeDetailes.university} onChange={e => setResumeDetailes({ ...resumeDetailes, university: e.target.value })} id="standard-basic-universtiy" label="University" variant="standard" />
                                <TextField value={resumeDetailes.passoutYear} onChange={e => setResumeDetailes({ ...resumeDetailes, passoutYear: e.target.value })} id="standard-basic-passsout" label="Year of Passout" variant="standard" />
                            </div>
                        </div>

                        <div>
                            <h3>Work Experience</h3>
                            <div className="p-3 row">
                                <TextField value={resumeDetailes.jobType} onChange={e => setResumeDetailes({ ...resumeDetailes, jobType: e.target.value })} id="standard-basic-job" label="Job or Internship" variant="standard" />
                                <TextField value={resumeDetailes.company} onChange={e => setResumeDetailes({ ...resumeDetailes, company: e.target.value })} id="standard-basic-company" label="Company Name" variant="standard" />
                                <TextField value={resumeDetailes.cLocation} onChange={e => setResumeDetailes({ ...resumeDetailes, cLocation: e.target.value })} id="standard-basic-company-loc" label="Company Location" variant="standard" />            <TextField value={resumeDetailes.duration} onChange={e => setResumeDetailes({ ...resumeDetailes, duration: e.target.value })} id="standard-basic-duration" label="Duration" variant="standard" />
                            </div>
                        </div>

                    </Box>
                </Box>
            </Modal>
        </div>
    )
}

export default Edit