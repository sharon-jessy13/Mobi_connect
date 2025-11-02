import React, { useState } from 'react';
import '../styles/EmployePage.css';
import { FiFileText, FiUploadCloud, FiUpload, FiEye } from 'react-icons/fi';
import noteIcon from "../assets/svg/Note.svg";
import Header from "../components/Header";
import EmployeeProfile from "../components/EmployeeProfile";
import viewPoliceIcon from "../assets/svg/viewpolice.svg";
import RequiredInfo from '../components/RequiredInfo';
import eclipseIcon from '../assets/svg/Ellipse.svg';
import cloudIcon from '../assets/svg/icon.svg';


const MobiConnectEmployee = () => {
    // State for the form fields
    const [accessType, setAccessType] = useState('mobi');
    const [macAddress, setMacAddress] = useState('');
    const [assetNumber, setAssetNumber] = useState('2033004847');
    const [modelNumber, setModelNumber] = useState('NP370E5L-S03IN');
    const [justification, setJustification] = useState('Need Mobi Connect Access');
    const [comments, setComments] = useState('XXX-XXX-XX-XXX-X');
    const [fileName, setFileName] = useState('');


    const handleBackClick = () => console.log("Back button clicked");
    const handleClockClick = () => console.log("Clock icon clicked");
    const handleAvatarClick = () => console.log("Avatar clicked");
    const handleNameClick = () => console.log("Name clicked");
    const handleEmailClick = () => console.log("Email clicked");
    const handleDesignationClick = () => console.log("Designation clicked");
    const handleDivisionClick = () => console.log("Division clicked");
    const handleLocationClick = () => console.log("Location clicked");
    const handleManagerClick = () => console.log("Manager clicked");

    const employeeData = {
        initials: "MK",
        name: "Manoj Kandan M",
        genId: "255048778",
        email: "Manoj.kandan@partner.samsung.com",
        designation: "Outsourcing",
        division:
            "Tech Strategy Team\\Smart Infra Group\\Information System & AI Tools",
        location: "Bangalore",
        manager: "Ravindra S R (06786669)",
        isOnline: true,
    };


    // Handle file input change
    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = {
            accessType,
            macAddress,
            assetNumber,
            modelNumber,
            justification,
            comments,
            fileName,
        };
        console.log('Form Submitted:', formData);
        // Add your form submission logic here (e.g., API call)
    };

    return (
        <div className="mobi_connet-page-wrapper">


            <Header
                breadcrumb="My Workspace >  WIFI Access Request"
                title={
                    <span>
                        WIFI Access Request
                        <span className="employee-submit-text"> - Employee submit</span>
                    </span>
                }
                onBackClick={handleBackClick}
                onClockClick={handleClockClick}
            />
            <EmployeeProfile
                employee={employeeData}
                onAvatarClick={handleAvatarClick}
                onNameClick={handleNameClick}
                onEmailClick={handleEmailClick}
                onDesignationClick={handleDesignationClick}
                onDivisionClick={handleDivisionClick}
                onLocationClick={handleLocationClick}
                onManagerClick={handleManagerClick}
            />
            <RequiredInfo />


            {/* This is the main component class you requested */}
            <form className="mobi_connet" onSubmit={handleSubmit}>

                {/* 1. Access Type Header */}
                <div className="mobi_connet-header">
                    <span className="mobi_connet-header-title">Access Type</span>
                    <button type="button" className="mobi_connet-note-btn">
                        <img
                            src={noteIcon}
                            alt="Note"
                            className="mobi_connet-note-icon"
                        />
                    </button>
                </div>

                {/* 2. Radio Buttons */}
                <div className="mobi_connet-field">
                    <div className="mobi_connet-radio-group">
                        <label className="mobi_connet-radio-label">
                            <input
                                type="radio"
                                name="accessType"
                                value="mobi"
                                checked={accessType === 'mobi'}
                                onChange={(e) => setAccessType(e.target.value)}
                            />
                            <span>Mobi Connect</span>
                        </label>
                        <label className="mobi_connet-radio-label">
                            <input
                                type="radio"
                                name="accessType"
                                value="jupiter"
                                checked={accessType === 'jupiter'}
                                onChange={(e) => setAccessType(e.target.value)}
                            />
                            <span>Jupiter</span>
                        </label>
                    </div>
                </div>

                {/* 3. Input Fields using "row controls-row" */}
                <div className="row controls-row">
                    <div className="control">
                        <label className="control-label" htmlFor="macAddress">
                            MAC Address <span className="mobi_connet-required">*</span>
                        </label>
                        <input
                            className="control-input"
                            type="text"
                            id="macAddress"
                            value={macAddress}
                            onChange={(e) => setMacAddress(e.target.value)}
                            placeholder="00 - A5 - 54 - DC - 5B - 77"
                            required
                        />
                    </div>

                    <div className="control">
                        <label className="control-label" htmlFor="assetNumber">
                            Asset Number <span className="mobi_connet-required">*</span>
                        </label>
                        <input
                            className="control-input"
                            type="text"
                            id="assetNumber"
                            value={assetNumber}
                            onChange={(e) => setAssetNumber(e.target.value)}
                            required
                        />
                    </div>

                    <div className="control">
                        <label className="control-label" htmlFor="modelNumber">
                            Model Number <span className="mobi_connet-required">*</span>
                        </label>
                        <input
                            className="control-input"
                            type="text"
                            id="modelNumber"
                            value={modelNumber}
                            onChange={(e) => setModelNumber(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* 4. Full-width Justification Field */}
                <div className="mobi_connet-field">
                    <label className="control-label" htmlFor="justification">Justification</label>
                    <textarea
                        className="control-input" /* Re-using the class */
                        id="justification"
                        value={justification}
                        onChange={(e) => setJustification(e.target.value)}
                        rows="3"
                    />
                </div>

                {/* 5. File Upload Field */}
                <div className="mobi_connet-field">
                    <label className="control-label">Additional Information</label>
                    <div className="mobi_connet-file-upload">
                        <label htmlFor="fileUpload" className="mobi_connet-file-dropzone">
                            <input type="file" id="fileUpload" onChange={handleFileChange} />
                            <div className="mobi_connet-file-icon-wrapper">
                <img 
                  src={eclipseIcon} 
                  alt="Background" 
                  className="mobi_connet-file-icon-bg" 
                />
                <img 
                  src={cloudIcon} 
                  alt="Upload" 
                  className="mobi_connet-file-icon-fg" 
                />
            </div>
                            <div>
                                <span>{fileName || 'Choose File'}</span>
                                <small>Excel format • Max. 4MB</small>
                            </div>
                        </label>
                        <button type="button" className="mobi_connet-upload-btn">
                            <FiUpload />
                            <span>Upload</span>
                        </button>
                    </div>
                </div>

                {/* 6. Comments Field */}
                <div className="mobi_connet-field">
                    <label className="control-label" htmlFor="comments">Comments (Max. 500 Characters)</label>
                    <textarea
                        className="control-input" /* Re-using the class */
                        id="comments"
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        maxLength="500"
                        rows="4"
                    />
                </div>

                {/* 7. Footer Section */}
                <div className="mobi_connet-footer">

                    {/* View Policies Div */}
                    <div className="view-policies-section" >
                        {/* Use either the imported image */}
                        <img
                            src={viewPoliceIcon}
                            alt="View Policies"
                            className="view-policies-icon"
                        />


                        <span className="view-policies-text">View Policies</span>
                    </div>

                    {/* Action Buttons Div */}
                    <div className="action-buttons">
                        <button type="submit" className="mobi_connet-submit-btn">
                            Submit
                        </button>
                    </div>

                </div>
            </form>
        </div>
    );
};

export default MobiConnectEmployee;