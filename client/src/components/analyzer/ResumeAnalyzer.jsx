import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileUp,
  FileText,
  X,
  UploadCloud,
  Sparkles,
  BriefcaseBusiness,
  FileCheck,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import { uploadResume } from "../../services/resumeService";

const jobRoles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Software Engineer",
  "Java Developer",
  "React Developer",
  "Node.js Developer",
  "Data Analyst",
  "Cloud Engineer",
  "Cloud Data Engineer",
  "DevOps Engineer",
  "AI/ML Engineer",
  "Other",
];

export default function ResumeAnalyzer() {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [jobRole, setJobRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle PDF selection
  const handleFile = (selectedFile) => {
    setError("");
    setSuccess("");

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" ||
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please upload your resume in PDF format.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    if (selectedFile.size === 0) {
      setError("The selected PDF file is empty.");
      return;
    }

    setFile(selectedFile);
  };

  // Handle drag and drop
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (isSubmitting) return;

    handleFile(e.dataTransfer.files[0]);
  };

  // Remove selected file
  const handleRemoveFile = () => {
    setFile(null);
    setError("");
    setSuccess("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Upload resume to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    if (!jobRole) {
      setError("Please select your target job role.");
      return;
    }

    const formData = new FormData();

    formData.append("resume", file);
    formData.append("jobRole", jobRole);
    formData.append("jobDescription", jobDescription);

    try {
      setIsSubmitting(true);

      const response = await uploadResume(formData);

      if (response.success && response.resume?.id) {
        navigate(`/analysis/${response.resume.id}`);
        return;
      }

      throw new Error(
        "Analysis completed, but the result could not be opened.",
      );

      // Reset form after successful upload
      setFile(null);
      setJobRole("");
      setJobDescription("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to upload your resume. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Heading */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[2px] text-zinc-500">
          <Sparkles size={14} />
          AI RESUME INTELLIGENCE
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Analyze Your Resume
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">
          Upload your resume and discover how well it aligns with your desired
          job role. Get insights to improve your next application.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Resume Upload */}
        <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-200">
              <FileUp size={19} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Upload Your Resume
              </h2>

              <p className="mt-1 text-xs text-zinc-500">
                Upload your latest resume to get started.
              </p>
            </div>
          </div>

          {!file ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                if (!isSubmitting) setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => {
                if (!isSubmitting) fileInputRef.current?.click();
              }}
              className={`flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-8 text-center transition-all duration-300 ${
                isDragging
                  ? "border-white/50 bg-white/[0.07]"
                  : "border-white/[0.15] bg-white/[0.015] hover:border-white/30 hover:bg-white/[0.035]"
              } ${isSubmitting ? "pointer-events-none opacity-60" : ""}`}
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-zinc-300">
                <UploadCloud size={25} />
              </div>

              <h3 className="text-sm font-medium text-zinc-200">
                Drag and drop your resume here
              </h3>

              <p className="mt-2 text-xs text-zinc-500">
                or click to browse files
              </p>

              <span className="mt-5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] text-zinc-400">
                PDF format · Maximum 5 MB
              </span>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-zinc-200">
                  <FileText size={20} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {file.name}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB · PDF document
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleRemoveFile}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white/[0.08] hover:text-white disabled:opacity-40"
                aria-label="Remove resume"
              >
                <X size={17} />
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            disabled={isSubmitting}
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </section>

        {/* Target Role */}
        <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-200">
              <BriefcaseBusiness size={19} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Target Job Role
              </h2>

              <p className="mt-1 text-xs text-zinc-500">
                Select the position you're applying for.
              </p>
            </div>
          </div>

          <label className="mb-2 block text-xs font-medium text-zinc-400">
            Desired job position <span className="text-red-400">*</span>
          </label>

          <select
            value={jobRole}
            onChange={(e) => setJobRole(e.target.value)}
            required
            disabled={isSubmitting}
            className="input-glass appearance-none disabled:opacity-60"
          >
            <option value="" disabled className="bg-[#111216]">
              Select your target job role
            </option>

            {jobRoles.map((role) => (
              <option
                key={role}
                value={role}
                className="bg-[#111216] text-white"
              >
                {role}
              </option>
            ))}
          </select>
        </section>

        {/* Job Description */}
        <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-200">
              <FileCheck size={19} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Job Description
                <span className="ml-2 text-[10px] font-normal text-zinc-500">
                  OPTIONAL
                </span>
              </h2>

              <p className="mt-1 text-xs text-zinc-500">
                Add a specific job description for a more targeted analysis.
              </p>
            </div>
          </div>

          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={6}
            maxLength={10000}
            disabled={isSubmitting}
            placeholder="Paste the job description here..."
            className="input-glass min-h-[150px] resize-y leading-7 disabled:opacity-60"
          />

          <p className="mt-2 text-right text-[11px] text-zinc-600">
            {jobDescription.length}/10000 characters
          </p>
        </section>

        {/* Error Message */}
        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.05] px-4 py-3 text-xs leading-5 text-red-300">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="flex items-start gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] px-4 py-3 text-xs leading-5 text-emerald-300">
            <FileCheck size={16} className="mt-0.5 shrink-0" />
            {success}
          </div>
        )}

        {/* Submit */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="max-w-md text-xs leading-5 text-zinc-500">
            Your resume will be evaluated against your selected role and job
            requirements.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-white px-8 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-200 hover:shadow-[0_0_25px_rgba(255,255,255,0.12)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? "Uploading Resume..." : "Analyze My Resume"}

            {!isSubmitting && (
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
