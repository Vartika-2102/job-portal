import React, { useState } from "react";
import API from "../../Services/api";
// ^ adjust this relative path if your services folder is located elsewhere

const ResumeUpload = () => {
  const [resume, setResume] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedPath, setUploadedPath] = useState("");

  const handleUpload = async () => {
    if (!resume) {
      alert("Select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    setUploading(true);
    try {
      const { data } = await API.post("/auth/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUploadedPath(data.resume);
      alert("Resume uploaded successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to upload resume. Please make sure you are logged in."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container">
      <h2>Resume Upload</h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setResume(e.target.files[0])}
      />

      <br />
      <br />

      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? "Uploading..." : "Upload Resume"}
      </button>

      {uploadedPath && (
        <p className="text-success mt-3">
          Current resume on file:{" "}
          <a href={`http://localhost:5000${uploadedPath}`} target="_blank" rel="noreferrer">
            View
          </a>
        </p>
      )}
    </div>
  );
};

export default ResumeUpload;