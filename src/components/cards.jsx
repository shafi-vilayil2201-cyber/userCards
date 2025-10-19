import React from "react";
import "./Card.css";

function Card(props) {
  return (
    <div>
        
    <div className="job-card">
      <div className="job-header">
        <div className="logo">
          <img src={props.logo} alt="Logo" />
        </div>
        <button className="save-btn">Save 🔖</button>
      </div>

      <div className="job-body">
        <h3>{props.company} <span className="time">{props.datePosted}</span></h3>
        <h2>{props.post}</h2>
        <div className="tags">
          <span>{props.tag}</span>
          <span>{props.tag2}</span>
        </div>
      </div>

      <div className="job-footer">
        <div className="price">
          <h3>{props.pay}/hr</h3>
          <p>{props.location}</p>
        </div>
        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
    </div>
  );
}

export default Card;
