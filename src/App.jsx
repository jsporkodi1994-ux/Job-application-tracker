import React, { useState } from "react";
import "./App.css";

const App = () => {
  // 🔹 Step State
  const [currentStep, setCurrentStep] = useState(1);

  // 🔹 Form Data (collected across steps)
  const [formData, setFormData] = useState({
    personalName: "",
    email: "",
    experienceYears: "",
    coverLetter: "",
  });

  // 🔹 Error Message for validation
  const [error, setError] = useState("");

  // 🔹 Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Step Navigation Logic
  const nextStep = () => {
    // Step-specific validation
    if (currentStep === 1) {
      if (!formData.personalName || !formData.email) {
        setError("Please fill out both Name and Email before continuing.");
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.experienceYears || !formData.coverLetter) {
        setError("Please complete both fields before proceeding.");
        return;
      }
    }

    setError("");
    setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setError("");
    setCurrentStep((prev) => prev - 1);
  };

  // 🔹 Handle Final Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ Final Application Data:", formData);
    alert("Application submitted successfully!");
  };

  // 🔹 Render Different Steps Conditionally
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="form-step">
            <h2>Step 1: Personal Details</h2>
            <div className="form-group">
              <label>Name:</label>
              <input
                type="text"
                name="personalName"
                value={formData.personalName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="form-step">
            <h2>Step 2: Experience</h2>
            <div className="form-group">
              <label>Years of Experience:</label>
              <select
                name="experienceYears"
                value={formData.experienceYears}
                onChange={handleChange}
              >
                <option value="">Select...</option>
                <option value="0-1">0-1 Years</option>
                <option value="2-4">2-4 Years</option>
                <option value="5+">5+ Years</option>
              </select>
            </div>

            <div className="form-group">
              <label>Cover Letter:</label>
              <textarea
                name="coverLetter"
                rows="4"
                value={formData.coverLetter}
                onChange={handleChange}
                placeholder="Write your cover letter here..."
              ></textarea>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="form-step">
            <h2>Step 3: Review Your Application</h2>
            <div className="review-card">
              <p>
                <strong>Name:</strong> {formData.personalName}
              </p>
              <p>
                <strong>Email:</strong> {formData.email}
              </p>
              <p>
                <strong>Experience:</strong> {formData.experienceYears}
              </p>
              <p>
                <strong>Cover Letter:</strong>
                <br />
                {formData.coverLetter}
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <h1>🧾 Job Application Tracker</h1>

      <form onSubmit={handleSubmit} className="multi-step-form">
        {renderStep()}

        {error && <p className="error-msg">{error}</p>}

        <div className="navigation-buttons">
          {currentStep > 1 && (
            <button type="button" onClick={prevStep} className="nav-btn back-btn">
              ⬅ Back
            </button>
          )}

          {currentStep < 3 ? (
            <button type="button" onClick={nextStep} className="nav-btn next-btn">
              Next ➡
            </button>
          ) : (
            <button type="submit" className="submit-btn">
              Submit Application ✅
            </button>
          )}
        </div>
      </form>

      <div className="step-indicator">
        Step {currentStep} of 3
      </div>
    </div>
  );
};

export default App;
