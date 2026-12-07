import jobs from "../data/jobs";
import JobCard from "./JobCard";

function JobList({setSelectedJob, careerData}) {
  const userSkills = careerData?.skills
  ? careerData.skills
      .split(",")
      .map((skill) => skill.trim().toLowerCase())
  : [];
  const matchedJobs = jobs.filter((job) => {
  return (
    job.domain === careerData?.domain &&
    job.experience === careerData?.experience
  );
});
const jobsWithMatch = matchedJobs.map((job) => {
    const jobSkills = job.skills.map((skill) =>
      skill.toLowerCase()
    );

    return {
      ...job,
      jobSkills: jobSkills
    };
  });
  const jobsWithSkillMatch = jobsWithMatch.map((job) => {
  const matchingSkills = job.jobSkills.filter((skill) => {
    return userSkills.includes(skill);
  });
  const matchPercentage =
  (matchingSkills.length / job.jobSkills.length) * 100;

  return {
    ...job,
    matchingSkills: matchingSkills,
    matchPercentage: matchPercentage
  };
});
const sortedJobs = [...jobsWithSkillMatch].sort(
  (a, b) => b.matchPercentage - a.matchPercentage
);
  return (<>
  <div className="job-list-header">
    <h2>Recommended Jobs</h2>
    <div className="job-list">
      {sortedJobs.map((job) => (
        <JobCard
        key={job.id}
        job={job} 
        setSelectedJob={setSelectedJob}
        />
      ))}
    </div>
    </div>
    </>
  );
}

export default JobList;