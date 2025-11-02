import React, { useState } from 'react';

import '../styles/AprovalPage.css';

import noteIcon from "../assets/svg/Note.svg";
import Header from "../components/Header";
import EmployeeProfile from "../components/EmployeeProfile";
import viewPoliceIcon from "../assets/svg/viewpolice.svg";
import RequiredInfo from '../components/RequiredInfo';
import transferWorkflowGraphic from "../assets/svg/transfer-workflow.svg";
import filedownload from "../assets/svg/file-download.svg";
import pdficon from "../assets/svg/Container.svg"

const MobiConnectApproval = () => {
    // State for the form fields
    const [accessType, setAccessType] = useState('mobi');
    const [macAddress, setMacAddress] = useState('00 - A5 - 54 - DC - 5B - 77');
    const [assetNumber, setAssetNumber] = useState('2033004847');
    const [modelNumber, setModelNumber] = useState('NP370E5L-S03IN');
    const [justification, setJustification] = useState('Need Mobi Connect Access');
    const [comments, setComments] = useState('XXX-XXX-XX-XXX-X');

    // Handlers
    const handleBackClick = () => console.log("Back button clicked");
    const handleClockClick = () => console.log("Clock icon clicked");
    const handleAvatarClick = () => console.log("Avatar clicked");
    const handleNameClick = () => console.log("Name clicked");
    const handleEmailClick = () => console.log("Email clicked");
    const handleDesignationClick = () => console.log("Designation clicked");
    const handleDivisionClick = () => console.log("Division clicked");
    const handleLocationClick = () => console.log("Location clicked");
    const handleManagerClick = () => console.log("Manager clicked");
    const handleViewPoliciesClick = () => console.log("View Policies Clicked");
    const handleRestartClick = () => console.log("Restart Clicked");
    const handleApproveClick = () => console.log("Approve Clicked");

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

    // 3. RENAMED WRAPPER CLASS
    return (
        <div className="mobi_connet_approval-page-wrapper">
            <Header
                breadcrumb="My Workspace >  WIFI Access Request"
                title={
                    <span>
                        WIFI Access Request
                        {/* 4. UPDATED TITLE */}
                        <span className="employee-submit-text"> - Manager Approval</span>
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

            {/* 5. RENAMED FORM CLASS */}
            <form className="mobi_connet_approval" onSubmit={(e) => e.preventDefault()}>

                {/* 1. Access Type Header (classes renamed) */}
                <div className="mobi_connet_approval-header">
                    <span className="mobi_connet_approval-header-title">Access Type</span>
                    <button type="button" className="mobi_connet_approval-note-btn">
                        <img
                            src={noteIcon}
                            alt="Note"
                            className="mobi_connet_approval-note-icon"
                        />
                    </button>
                </div>

                {/* 2. Radio Buttons (classes renamed) */}
                <div className="mobi_connet_approval-field">
                    <div className="mobi_connet_approval-radio-group">
                        <label className="mobi_connet_approval-radio-label">
                            <input
                                type="radio"
                                name="accessType"
                                value="mobi"
                                checked={accessType === 'mobi'}
                                readOnly
                            />
                            <span>Mobi Connect</span>
                        </label>
                        <label className="mobi_connet_approval-radio-label">
                            <input
                                type="radio"
                                name="accessType"
                                value="jupiter"
                                checked={accessType === 'jupiter'}
                                readOnly
                            />
                            <span>Jupiter</span>
                        </label>
                    </div>
                </div>

                {/* 3. Input Fields (classes renamed) */}
                <div className="row controls-row-approval">
                    <div className="control-approval">
                        <label className="control-label-approval" htmlFor="macAddress">
                            MAC Address <span className="mobi_connet_approval-required">*</span>
                        </label>
                        <input
                            className="control-input-approval"
                            type="text"
                            id="macAddress"
                            value={macAddress}
                            readOnly
                        />
                    </div>
                    <div className="control-approval">
                        <label className="control-label-approval" htmlFor="assetNumber">
                            Asset Number <span className="mobi_connet_approval-required">*</span>
                        </label>
                        <input
                            className="control-input-approval"
                            type="text"
                            id="assetNumber"
                            value={assetNumber}
                            readOnly
                        />
                    </div>
                    <div className="control-approval">
                        <label className="control-label-approval" htmlFor="modelNumber">
                            Model Number <span className="mobi_connet_approval-required">*</span>
                        </label>
                        <input
                            className="control-input-approval"
                            type="text"
                            id="modelNumber"
                            value={modelNumber}
                            readOnly
                        />
                    </div>
                </div>

                {/* 4. Justification (classes renamed, readOnly) */}
                <div className="mobi_connet_approval-field">
                    <label className="control-label-approval" htmlFor="justification">Justification</label>
                    <textarea
                        className="control-input-approval"
                        id="justification"
                        value={justification}
                        rows="3"
                        readOnly
                    />
                </div>

                {/* 5. --- NEW ATTACHMENT SECTION --- */}
                <div className="mobi_connet_approval-field">
                    <label className="control-label-approval">Additional Information</label>
                    <div className="mobi_connet_approval-attachment-box">
                        <img
                            src={pdficon}
                            alt="pdficon"
                            className="mobi_connet_approval-file-icon" />
                        <div className="mobi_connet_approval-file-details">
                            <span>xxx-xxx-xxxxxx.pdf</span>
                            <small>11 Sep, 2025  12:24pm • 13MB</small>
                        </div>
                        <button type="button" className="mobi_connet_approval-trash-btn">
                            <img
                                src={filedownload}
                                alt="filedownload"
                                className="file-download-icon"
                            />
                        </button>
                    </div>
                </div>

                {/* 6. Comments (classes renamed, readOnly) */}
                <div className="mobi_connet_approval-field">
                    <label className="control-label-approval" htmlFor="comments">Comments (Max. 500 Characters)</label>
                    <textarea
                        className="control-input-approval"
                        id="comments"
                        value={comments}
                        maxLength="500"
                        rows="4"
                        readOnly
                    />
                </div>

                {/* 7. --- NEW FOOTER BUTTONS --- */}
                <div className="mobi_connet_approval-footer">
                    <button type="button" className="mobi_connet_approval-btn-restart" onClick={handleRestartClick}>

                        <span>Restart</span>
                    </button>
                    <button type="button" className="mobi_connet_approval-btn-approve" onClick={handleApproveClick}>
                        <span>Approve</span>
                    </button>
                </div>

                {/* 8. --- NEW TRANSFER WORKFLOW BAR --- */}
                {/* Transfer Workflow */}
                <img
                    src={transferWorkflowGraphic}
                    alt="Transfer Workflow"
                    className="transfer-workflow-image"
                />

                {/* 9. --- NEW VIEW POLICIES FOOTER --- */}
                <div className="mobi_connet_approval-view-policies" onClick={handleViewPoliciesClick}>
                    <img
                        src={viewPoliceIcon}
                        alt="View Policies"
                        className="mobi_connet_approval-view-policies-icon"
                    />
                    <span className="mobi_connet_approval-view-policies-text">View Policies</span>
                </div>
            </form>
        </div>
    );
};

export default MobiConnectApproval;