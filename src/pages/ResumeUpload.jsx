import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

const ResumeUpload = ({ userEmail, onLogout }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const navigate = useNavigate();

  const handleUpload = () => {
    if (!resumeFile) {
      alert("Please upload a resume file.");
      return;
    }
    const fakeSummary = `
      • 4+ years experience as React Developer
      • Strong in Redux, JavaScript, Tailwind  
      • Worked on API integrations, responsive UI
      • Good problem-solving & debugging skills.
    `;

    navigate("/resume-summary", {
      state: { summary: fakeSummary },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header userEmail={userEmail} onLogout={onLogout} />
      <div className="mt-32 mx-auto w-full max-w-xl bg-white p-10 rounded-2xl shadow-xl border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
          Upload Your Resume
        </h2>
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition">
          <p className="text-gray-600 mb-3">
            Drag & drop
          </p>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResumeFile(e.target.files[0])}
            className="w-full cursor-pointer text-sm text-gray-700"
          />
        </div>
        {resumeFile && (
          <p className="mt-4 text-center text-green-600 font-medium">
            Selected: {resumeFile.name}
          </p>
        )}
        <button
          onClick={handleUpload}
          className="mt-6 w-full py-3 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow hover:bg-blue-700 transition"
        >
          Upload & Generate Summary
        </button>
      </div>
      <footer className="text-center py-4 text-sm text-gray-500 mt-auto">
        © 2025 AI Interview Studio — Powered by Smart AI
      </footer>
    </div>
  );
};

export default ResumeUpload;
