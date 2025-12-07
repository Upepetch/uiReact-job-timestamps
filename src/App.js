import React, { useState } from 'react';
import{FaSun, FaMoon} from "react-icons/fa";
import './App.css';
import { Header } from './component/Header';
import { Footer } from './component/Footer';
import { JobColumn } from './component/JobColumn';
import toDoList from './images/to-do-list.jpg'; 
import inProgressimg from './images/inprogressImage.png';
import done from './images/completedImage.jpg';
import { categoryStyles } from './component/CategorySelector';
import { useEffect } from "react";


function App() {
 const [darkMode, setDarkMode] = useState(false);

 const [searchTerm, setSearchTerm] = useState('');

   // Load jobs from localStorage on first render
 const [jobs, setJobs] = useState(() => {
    const storedJobs = localStorage.getItem("jobs");
    return storedJobs ? JSON.parse(storedJobs) : [];
 });

   // Save jobs to localStorage whenever they change
  useEffect(() => {
      localStorage.setItem("jobs", JSON.stringify(jobs));
    
  }, [jobs]);


const addNewJob = (jobDetails) => {
  const newJob = {
    id: crypto.randomUUID(),
    title: jobDetails.title,
    categories: jobDetails.categories.length > 0 ? jobDetails.categories : ['default'],
    status: jobDetails.status || 'Need to Start',
    // Add a timestamp to each job and sort them by creation date within each column.
    createdAt: new Date().toISOString()
  };

  setJobs(prevJobs => [...prevJobs, newJob]);
  console.log('Added job:', newJob);
 };

 const deleteJob = (id) => {
  setJobs(prevJobs => {
    const updated = prevJobs.filter(job => job.id !== id);
    console.log("Remaining jobs:", updated.length);
    return updated;
  });
};


const clearAllJobs = () => {
  setJobs([]);
  // localStorage.removeItem('jobs');
};


 const updateJobStatus = (id, newStatus) => {
   console.log("Updating job:", id, "to", newStatus);
    setJobs(prevJobs =>
      prevJobs.map(job => 
        job.id === id ? {...job, status: newStatus} : job
       )
    );
 };


 const editJob = (id, updatedFields) => {
  setJobs(prevJobs =>
    prevJobs.map(job =>
      job.id === id ?  {...job, ...updatedFields} : job
    )
  );
  
 };

//  Implement drag-and-drop functionality to move jobs between columns.
    const handleDragStart = (e, jobId) => {
     e.dataTransfer.setData('jobId', jobId);
  };

  const handleDrop = (e, newStatus) => {
        const jobId = e.dataTransfer.getData('jobId');
        setJobs((prevJobs) =>
        prevJobs.map((job) =>
          job.id === jobId ? {...job, status: newStatus} : job
     )
    ); 
  };
   
  const sortedJobs = [...jobs].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

   const filteredJobs = sortedJobs.filter(job =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     (job.category && job.category.toLowerCase().includes(searchTerm.toLowerCase())) 
  );
 

  return (
    <div className={darkMode ? "app-dark-mode" : "App"}>
      <div className='app-container'>
      <div className='dark-mode-toggle'>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <FaSun style={{ color: "#FFA500", fontSize: "1.5rem" }}/> : <FaMoon />}
        </button>
      </div>

     <Header addNewJob={addNewJob} clearAllJobs={clearAllJobs}/>

     <input 
       type="text"
       placeholder='Search job by title or category...'
       value={searchTerm}
       onChange={(e) => setSearchTerm(e.target.value)}
       className='search-input'
       
      />

      <main className='header-func'>
        <JobColumn 
            imageIcon = {toDoList}  
            status = 'Need to Start' 
            jobs={filteredJobs.filter(job => job.status === 'Need to Start')} 
            deleteJob={deleteJob}
            updateJobStatus={updateJobStatus}
            editJob={editJob}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
            categoryStyles={categoryStyles}
        
        />
        <JobColumn 
            imageIcon = {inProgressimg}  
            status = 'Work in progress' 
            jobs={filteredJobs.filter(job => job.status === 'Work in progress')} 
            deleteJob={deleteJob}
            updateJobStatus={updateJobStatus}
            editJob={editJob}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
            categoryStyles={categoryStyles}

         />
        <JobColumn 
            imageIcon = {done}  
            status = 'Completed' 
            jobs={filteredJobs.filter(job => job.status === 'Completed')} 
            deleteJob={deleteJob}
            updateJobStatus={updateJobStatus}
            editJob={editJob}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
            categoryStyles={categoryStyles}

       />
      </main>
     <Footer />
     </div>
    </div>
  );
};

export default App;
