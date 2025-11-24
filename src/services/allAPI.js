import commonAPI from "./commonAPI"
import serverURL from "./serverURL"

// add resume api: call userInput when finish btn is clicked
export const addResumeAPI = async (resumeDetailes)=>{
  return  await commonAPI("POST",`${serverURL}/resumes`,resumeDetailes)
}

// View resume api: 
export const viewResumeAPI = async (id)=>{
  return await commonAPI("GET",`${serverURL}/resumes/${id}`,{})
}

// Update api 
export const editResumeAPI = async (id,resumeDetailes)=>{
  return await  commonAPI("PUT",`${serverURL}/resumes/${id}`,resumeDetailes)
}

// Add history api
export const addHistoryAPI = async (resumeHistory)=>{
  return await commonAPI(`"POST",${serverURL}/history`,resumeHistory)
}
