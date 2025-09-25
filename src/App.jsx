import React from "react";
import "./App.css";

function SidebarPhoto() {
   return (
   <div className="photo-wrap">
      {/* Update the src attribute to point to your actual profile image
      */}
      <img src="/images/profile.jpg" alt="Profile" className="photo" /> 
    </div>
 );
}

function SidebarName() {
  return (
    <div className="name-block">
      <div className="name-first">Micole Justine</div>
      <div className="name-last">David</div>
    </div>
  );
}

function SidebarContact() {
   return (
    <div className="sidebar-section contact-block">
       <div className="sidebar-contact">
       <h3 className="sidebar-title">Contact</h3>
      </div>
     <div className="contact-item">
       <div className="label">Address</div>
       <div className="value">San Agustin, City of San Fernando, Pampanga</div>
     </div>
     <div className="contact-item">
       <div className="label">Phone</div>
       <div className="value">+63 916 549 5009</div>
     </div>
       <div className="contact-item">
       <div className="label">E-mail</div>
       <div className="value">mjrdavid.student@ua.edu.ph</div>
     </div>
   </div>
   );
}

function SidebarSkills() {
   return (
    <div className="sidebar-section skills-block">
      <div className= "sidebar-skills1">
        <h3 className="sidebar-title">Skills</h3>
      </div>
      <ul className="sidebar-skills">
         <li>Certified IT Database Specialist.</li>
         <li>Skilled in critical thinking</li>
         <li>Strong problem-solving and teamwork</li>
         <li> Expertise in responsive design, cross-browser compatibility.</li>
      </ul>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
     <SidebarPhoto />
     <SidebarName />
     <SidebarContact />
     <SidebarSkills />
    </aside>
  );
}

function ProfileSection() {
  return (
    <section className="profile-section">
        <p className="profile-text">
         A Web Developer dedicated to building functional, user-friendly digital products. Core expertise lies in full-stack development. Develops dynamic front ends with React, HTML, CSS, and JavaScript, ensuring every site is responsive and works flawlessly on any device. For the back end, utilizes Node.js, PHP, and MySQL to handle data and server logic. Specializes in achieving high performance through smart API integration and optimization, proving commitment to excellent results and technical problem-solving.
        </p>
    </section>
  );
}

function EducationEntry({ degree, school, date }) {
  return (
    <div className="education-entry">
      <div className="edu-left" />
      <div className="edu-right">
      <div className="edu-degree">{degree}</div>
      <div className="edu-school">{school}</div>
      <div className="edu-date">{date}</div>
    </div>
  </div>
  );
}

function EducationSection() {
  return (
    <section className="section">
      <h2 className="section-heading">Education</h2>
      <div className="educ-container-contents">
        <EducationEntry
          degree="Bachelor of Science in Information Technology"
          school="University of the Assumption – San Fernando, Pampanga, Philippines"
        />
        <EducationEntry
          degree="Senior High School – HUMMStrand"
          school="Pampanga High School - City of San Fernando, Pampanga, Philippines"
        />
      </div>
    </section>
  );
}

function JobEntry({ from, title, bullets }) {
  return (
    <div className="job-entry">
      <div className="job-date">{from}</div>
      <div className="job-body">
      <div className="job-title">{title}</div>

        <ul className="job-bullets">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ExperienceSection() {
  return (
    <section className="section">
      <h2 className="section-heading">Experience</h2>
      <JobEntry
        from="2025"
        title="Web Developer"
        bullets={[
          "Built fast websites and apps. Used HTML, CSS, JavaScript, and React to make them work well on phones and computers.",
          "Created and updated APIs and backend logic with Node.js and Express.",
          "Improved how fast the site loaded and made it easier for people and search engines to use.",
          "Worked with clients to understand what they needed and gave them custom web solutions.",
        ]}
      />
      <JobEntry
        from="2024"
        title="Graphic Designer / Web Developer"
        bullets={[
          "Built a responsive educational site for TechKada 2025.",
          "Used an front-end development skills to build a clean and user friendly design.",
          "Collaborating with my teammates and present a functional and friendy to use website.",
        ]}
      />
      <JobEntry
      from="2017 - 2020"
        title="Intern"
        company="New Digital Creatives, Clark, Pampanga, Philippines"
        bullets={[
          "Worked directly on projects to gain experience in both front-end coding and website content tools.",
          "Worked with senior staff to add new features and fix small issues on existing sites.",
        ]}
      />
    </section>
  );
}

function Main() {
  return (
    <main className="main">
      <ProfileSection />
      <EducationSection />
      <ExperienceSection />
    </main>
    );
}

function App() {
  return (
    <div className="resume-wrap">
      <Sidebar />
      <Main />
    </div>
  );
}

export default App;