import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ResumeSummary = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const summary = location.state?.summary;
  if (!summary) {
    return <p className="text-center mt-20">No summary found.</p>;
  }
  return (
    <div className="min-h-screen px-6 py-20 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center">Resume Summary</h1>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
        <pre className="whitespace-pre-wrap text-gray-700">{summary}</pre>
        <button
          onClick={() => navigate("/start-interview")}
          className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Start Interview
        </button>
      </div>
    </div>
  );
};

export default ResumeSummary;
