import './App.css';
import Header from './components/Header';
import CareerForm from './components/CareerForm';
import JobList from './components/Joblist';
import { useState } from 'react';
import JobDetails from './components/JobDetails';
function App(){
  const [selectedJob, setSelectedJob]=useState(null);
  const[careerData,setCareerData]=useState(null);
  return (
  <>
    <Header/>
    <CareerForm setCareerData={setCareerData}/>
    <JobList setSelectedJob={setSelectedJob}
    careerData={careerData}/>
    <JobDetails job={selectedJob} />
  </>
  );
}
export default App;