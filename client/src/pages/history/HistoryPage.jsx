
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";
import { getMyResumes } from "../../services/resumeService";

export default function HistoryPage() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await getMyResumes();
        setResumes(response.resumes || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load resume history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, []);

  const filteredResumes = resumes.filter((resume) => {
    const query = search.toLowerCase();

    return (
      resume.originalName?.toLowerCase().includes(query) ||
      resume.jobRole?.toLowerCase().includes(query)
    );
  });

  const getStatus = (status) => {
    switch (status) {
      case "completed":
        return {
          label: "Completed",
          icon: CheckCircle2,
          style: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
        };
      case "failed":
        return {
          label: "Failed",
          icon: AlertCircle,
          style: "text-red-400 bg-red-400/10 border-red-400/20",
        };
      case "processing":
        return {
          label: "Processing",
          icon: LoaderCircle,
          style: "text-amber-400 bg-amber-400/10 border-amber-400/20",
        };
      default:
        return {
          label: "Uploaded",
          icon: Clock,
          style: "text-zinc-400 bg-white/5 border-white/10",
        };
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formatSize = (bytes) => {
    if (!bytes) return "—";
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm text-zinc-500">
          <Clock size={15} />
          <span>Workspace</span>
          <span>/</span>
          <span className="text-zinc-300">Resume History</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white">
              Resume History
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Access and manage all your previous resume analyses.
            </p>
          </div>

          <Link
            to="/analyze"
            className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
          >
            <Sparkles size={16} />
            Analyze New Resume
          </Link>
        </div>
      </div>

      {/* Summary */}
      <div className="glass-card flex items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm text-zinc-400">Total resumes analyzed</p>
          <p className="mt-2 text-3xl font-semibold text-white">
            {resumes.length}
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <FileText className="text-zinc-300" size={22} />
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full">
  <Search
    size={18}
    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
  />

  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search by resume name or job role..."
    className="input-glass w-full !pl-10"
  />
</div>

      {/* Content */}
      <div className="glass-card overflow-hidden">
        <div className="border-b border-white/10 px-6 py-5">
          <h2 className="font-semibold text-white">Your Analyses</h2>
          <p className="mt-1 text-xs text-zinc-500">
            {filteredResumes.length} resume
            {filteredResumes.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <LoaderCircle className="animate-spin text-zinc-400" size={28} />
            <p className="mt-4 text-sm text-zinc-500">
              Loading your resume history...
            </p>
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <AlertCircle className="mx-auto text-red-400" size={28} />
            <p className="mt-3 text-sm text-red-400">{error}</p>
          </div>
        ) : filteredResumes.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <FileText size={28} className="text-zinc-400" />
            </div>
            <h3 className="mt-5 text-lg font-medium text-white">
              {search ? "No matching resumes" : "No resumes yet"}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-zinc-500">
              {search
                ? "Try searching with another resume name or job role."
                : "Your uploaded resumes and AI analysis reports will appear here."}
            </p>
            {!search && (
              <Link
                to="/analyze"
                className="btn-primary mt-6 px-5 py-3 text-sm font-semibold"
              >
                Analyze Your First Resume
              </Link>
            )}
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {filteredResumes.map((resume) => {
              const status = getStatus(resume.status);
              const StatusIcon = status.icon;

              return (
                <div
                  key={resume._id}
                  className="flex flex-col justify-between gap-5 px-6 py-5 transition hover:bg-white/[0.025] sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <FileText size={21} className="text-zinc-300" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-medium text-zinc-100">
                        {resume.originalName}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-500">
                        <span className="flex items-center gap-1.5">
                          <BriefcaseBusiness size={13} />
                          {resume.jobRole}
                        </span>
                        <span>{formatDate(resume.createdAt)}</span>
                        <span>{formatSize(resume.fileSize)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                    {resume.overallScore !== null &&
                      resume.overallScore !== undefined && (
                        <div className="text-left sm:text-right">
                          <p className="text-xl font-semibold text-white">
                            {resume.overallScore}
                            <span className="text-xs text-zinc-500">/100</span>
                          </p>
                          <p className="text-[10px] text-zinc-500">
                            Overall Score
                          </p>
                        </div>
                      )}

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${status.style}`}
                    >
                      <StatusIcon size={13} />
                      {status.label}
                    </span>

                    {resume.status === "completed" && (
                      <Link
                        to={`/analysis/${resume._id}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                        title="View analysis"
                      >
                        <ArrowUpRight size={17} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
