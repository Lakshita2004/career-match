import {useState} from "react";
function CareerForm({ setCareerData }){
  const [domain, setDomain] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");

    function handleSubmit(event) {
      event.preventDefault();

      setCareerData({
        domain: domain,
        experience: experience,
      skills: skills
    });
}
  return (
    <>
      <section className="career-form">
        <div className="form-header">
          <h2>Find your Career</h2>
          <p>
            Tell us about yourself and discover jobs that match your profile.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-fields">
            <div className="form-group">
              <label>Domain</label>
              <select
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
              >
                <option value="">Select Domain</option>
                <option value="IT">IT</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Design">Design</option>
              </select>
            </div>
            <div className="form-group">
              <label>Experience</label>
              <select
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
              >
                <option value="">Select Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0-2 years">0-2 years</option>
                <option value="1-3 years">1-3 years</option>
                <option value="3+ years">3+ years</option>
              </select>
            </div>
            <div className="form-group">
              <label>Skills</label>
              <input
                type="text"
                placeholder="e.g., HTML, CSS, JS"
                value={skills}
                onChange={(event) => setSkills(event.target.value)}
              />
            </div>
          </div>
          <button className="find-button" type="submit">
            Find Jobs
          </button>
        </form>
      </section>
    </>
  );
}
 export default CareerForm;