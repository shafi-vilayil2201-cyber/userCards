import React from 'react'
import Card from './components/cards'


function App(){
  const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Googleplex_Logo.png",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag: "Full-time",
    tag2: "Junior Level",
    pay: 50,
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Facebook_Logo_(2019).png",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "Backend Engineer",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 70,
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    datePosted: "2 days ago",
    post: "Cloud Solutions Architect",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 80,
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Apple_Logo_black.svg",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "iOS Developer",
    tag: "Full-time",
    tag2: "Junior Level",
    pay: 60,
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "10 days ago",
    post: "Software Engineer",
    tag: "Full-time",
    tag2: "Mid Level",
    pay: 65,
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Netflix_logo.svg",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Data Scientist",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 75,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/01/Twitter_bird_logo_2012.svg",
    companyName: "Twitter",
    datePosted: "1 month ago",
    post: "Full Stack Developer",
    tag: "Full-time",
    tag2: "Mid Level",
    pay: 55,
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/05/LinkedIn_Logo.svg",
    companyName: "LinkedIn",
    datePosted: "3 weeks ago",
    post: "Product Manager",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: 70,
    location: "Sunnyvale, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Adobe_Corporate_Logo.png",
    companyName: "Adobe",
    datePosted: "5 weeks ago",
    post: "UX Designer",
    tag: "Part-time",
    tag2: "Mid Level",
    pay: 40,
    location: "San Jose, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Intel_logo_%282020%29.svg",
    companyName: "Intel",
    datePosted: "10 weeks ago",
    post: "Hardware Engineer",
    tag: "Full-time",
    tag2: "Junior Level",
    pay: 55,
    location: "Santa Clara, USA"
  }
];

console.log(jobOpenings);

  return (
    <>
    <div className="card-container">
      {jobOpenings.map((elem)=>
      <Card company={elem.companyName} 
            post={elem.post} 
            logo={elem.brandLogo} 
            tag={elem.tag} 
            tag2={elem.tag2} 
            datePosted={elem.datePosted}
            pay={elem.pay}
            location={elem.location}
            />)}
      </div>
    </>

  )
}

export default App