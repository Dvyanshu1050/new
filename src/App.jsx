import React from 'react'
import Card from './Card.jsx'
import Navebar from './Navebar.jsx'

const App = () => {
const jobs = [
  {
    company: "Amazon",
    posted: "3 days ago",
    title: "Senior UI/UX Designer",
    type: "Part Time",
    level: "Senior Level",
    rate: "$120/h",
    location: "Mumbai, India",
    image: "https://logo.clearbit.com/amazon.com"
  },
  {
    company: "Google",
    posted: "1 day ago",
    title: "Frontend Developer",
    type: "Full Time",
    level: "Mid Level",
    rate: "$150/h",
    location: "Bangalore, India",
    image: "https://logo.clearbit.com/google.com"
  },
  {
    company: "Microsoft",
    posted: "2 days ago",
    title: "Backend Engineer",
    type: "Full Time",
    level: "Senior Level",
    rate: "$140/h",
    location: "Hyderabad, India",
    image: "https://logo.clearbit.com/microsoft.com"
  },
  {
    company: "Netflix",
    posted: "4 days ago",
    title: "React Developer",
    type: "Contract",
    level: "Junior Level",
    rate: "$110/h",
    location: "Remote",
    image: "https://logo.clearbit.com/netflix.com"
  },
  {
    company: "Apple",
    posted: "6 days ago",
    title: "iOS Developer",
    type: "Full Time",
    level: "Senior Level",
    rate: "$160/h",
    location: "Pune, India",
    image: "https://logo.clearbit.com/apple.com"
  },
  {
    company: "Adobe",
    posted: "5 hours ago",
    title: "UI Designer",
    type: "Internship",
    level: "Intern Level",
    rate: "$40/h",
    location: "Delhi, India",
    image: "https://logo.clearbit.com/adobe.com"
  },
  {
    company: "Flipkart",
    posted: "2 days ago",
    title: "Product Designer",
    type: "Full Time",
    level: "Mid Level",
    rate: "$130/h",
    location: "Noida, India",
    image: "https://logo.clearbit.com/flipkart.com"
  },
  {
    company: "Swiggy",
    posted: "7 days ago",
    title: "Backend Developer",
    type: "Part Time",
    level: "Junior Level",
    rate: "$90/h",
    location: "Chennai, India",
    image: "https://logo.clearbit.com/swiggy.com"
  },
  {
    company: "Zomato",
    posted: "8 hours ago",
    title: "Full Stack Developer",
    type: "Contract",
    level: "Senior Level",
    rate: "$145/h",
    location: "Remote",
    image: "https://logo.clearbit.com/zomato.com"
  },
  {
    company: "TCS",
    posted: "1 week ago",
    title: "Software Engineer",
    type: "Full Time",
    level: "Mid Level",
    rate: "$100/h",
    location: "Kolkata, India",
    image: "https://logo.clearbit.com/tcs.com"
  }
];
console.log(jobs);

 

  return (
    <>
    <Navebar/>
 
<div className="cardsPot">
  {jobs.map(function(job){
     return <Card job={job} key={job.company} />;
  })}
</div>

    </>
  )
}

export default App