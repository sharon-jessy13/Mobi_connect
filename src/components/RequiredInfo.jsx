import React from "react";
import "../styles/RequiredInfo.css";
import requiredIcon from "../assets/svg/Vector.svg";


const RequiredInfo = ({ onClick, className = "" }) => {
  return (
    <div className={`required-info ${className}`} onClick={onClick}>
      <div className="required-info-header">
        
        <img 
            src={requiredIcon} 
            alt="Required Information" 
            className="clipboard-icon" 
        />
        <span className="required-info-text">Required Information</span>
      </div>
    </div>
  );
};

export default RequiredInfo;