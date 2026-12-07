function JobDetails({job}){
  if(!job){
    return(
      <p className="job-details-empty">
        Select a job to see details.
      </p>
    );
  }
  return(
    <>
    <div className="job-details">
      <h2>{job.title}</h2>
      <p>{job.company}</p>
      <div>
        <h3>Job description</h3>
        <p>{job.description}</p>
      </div>
      <div>
        <h3>Required Skills</h3>
        <p>{job.skills}</p>
      </div>
      <div>
        <h3>Eligibility</h3>
        <p>{job.eligibility}</p>
      </div>
      <div>
        <h3>Experience</h3>
        <p>{job.experience}</p>
      </div>
      <div>
         <h3>Salary</h3>
        <p>{job.salary}</p>
      </div>
       <div>
        <h3>Location</h3>
        <p>{job.location}</p>
      </div>
      <div>
        <h3>Work Mode</h3>
        <p>{job.workMode}</p>
      </div>
      <div>
        <h3>Working Hours</h3>
        <p>{job.workingHours}</p>
      </div>
    </div>
    </>
  )
}
export default JobDetails;