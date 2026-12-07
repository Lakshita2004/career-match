// import JobDetails from "./JobDetails";

function JobCard({job, setSelectedJob}){
  return(
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.salary}</p>
      <p>{job.location}</p>
      <p>🎯 Match: {job.matchPercentage}%</p>
      <p>{job.experience}</p>
      <p>{job.workMode}</p>
      <button onClick={()=>setSelectedJob(job)}>
        View details
      </button>
    </div>
  );
}
export default JobCard;