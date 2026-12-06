
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FileText,
  TrendingUp,
  Target,
  ShieldCheck,
  ArrowUpRight,
  Plus,
  Clock3,
  Sparkles,
  ChevronRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { getMyResumes } from "../../services/resumeService";

// Get resume score from the saved analysis
const getResumeScore = (resume) => {
  const candidates = [
    resume.overallScore,
    resume.analysis?.overallScore,
    resume.analysis?.resumeScore,
    resume.analysis?.score,
  ];

  const score = candidates.find(
    (value) =>
      value !== null &&
      value !== undefined &&
      value !== "" &&
      Number.isFinite(Number(value))
  );

  return score !== undefined ? Number(score) : null;
};

// Get job match score if available

const getJobMatch = (resume) => {
  const score = resume.analysis?.jobMatchScore;

  return Number.isFinite(score) && score >= 0 && score <= 100
    ? score
    : null;
};


// Format date
const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function DashboardHome() {
  const { user } = useAuth();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch actual resume records
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyResumes();

        const resumeList = Array.isArray(response.resumes)
          ? response.resumes
          : Array.isArray(response)
            ? response
            : [];

        setResumes(resumeList);
      } catch (err) {
        console.error("Dashboard data error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate statistics
  
  // Calculate statistics
  const completedResumes = resumes.filter(
    (resume) => resume.status?.toLowerCase() === "completed"
  );

  const scoredResumes = completedResumes.filter(
    (resume) => getResumeScore(resume) !== null
  );

  const averageScore =
    scoredResumes.length > 0
      ? Math.round(
          scoredResumes.reduce(
            (total, resume) => total + getResumeScore(resume),
            0
          ) / scoredResumes.length
        )
      : 0;

  const bestScore =
    scoredResumes.length > 0
      ? Math.max(...scoredResumes.map(getResumeScore))
      : 0;

  const averageMatch = null;


  // Latest three analyses
  const recentAnalyses = [...resumes]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, 3);

  const stats = [
    {
      title: "Resumes Analyzed",
      value: completedResumes.length,
change: "Successfully analyzed resumes",
      icon: FileText,
    },
    {
      title: "Average Resume Score",
      value: scoredResumes.length ? `${averageScore}%` : "—",
      change: "Across scored analyses",
      icon: TrendingUp,
    },
    {
      title: "Best Resume Score",
      value: scoredResumes.length ? `${bestScore}%` : "—",
      change: "Your highest score",
      icon: Target,
    },
    {
      title: "Average Job Match",
      value: averageMatch !== null ? `${averageMatch}%` : "—",
      change: "Across available matches",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-9">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs text-zinc-500">
            <Sparkles size={14} />
            YOUR CAREER OVERVIEW
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Welcome back, {user?.name?.split(" ")[0] || "User"}
          </h1>

          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Track your progress, improve your resume, and move closer
            to your next opportunity.
          </p>
        </div>

        <Link
          to="/analyze"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.09]"
        >
          <Plus size={17} />
          Analyze New Resume
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:border-white/[0.16] hover:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-zinc-400">
                  {stat.title}
                </p>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] text-zinc-300">
                  <Icon size={17} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">
                {loading ? "—" : stat.value}
              </h2>

              <p className="mt-2 text-xs text-zinc-500">
                {stat.change}
              </p>
            </div>
          );
        })}
      </section>

      {/* Main content */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">
        {/* Recent analyses */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5 sm:px-6">
            <div>
              <h2 className="text-base font-semibold text-white">
                Recent Analyses
              </h2>

              <p className="mt-1 text-xs text-zinc-500">
                Your latest resume evaluations
              </p>
            </div>

            <Link
              to="/history"
              className="flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-white"
            >
              View all
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex min-h-52 items-center justify-center gap-3 text-sm text-zinc-400">
              <LoaderCircle size={19} className="animate-spin" />
              Loading your analyses...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="flex min-h-52 flex-col items-center justify-center gap-3 px-5 text-center">
              <AlertCircle size={25} className="text-red-400" />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && resumes.length === 0 && (
            <div className="flex min-h-52 flex-col items-center justify-center px-5 text-center">
              <FileText size={30} className="text-zinc-600" />

              <h3 className="mt-4 text-sm font-medium text-white">
                No analyses yet
              </h3>

              <p className="mt-2 text-xs text-zinc-500">
                Upload your first resume to see your results here.
              </p>

              <Link
                to="/analyze"
                className="mt-5 text-sm font-medium text-white hover:text-zinc-300"
              >
                Analyze your resume →
              </Link>
            </div>
          )}

          {/* Resume list */}
          {!loading && !error && recentAnalyses.length > 0 && (
            <div className="divide-y divide-white/[0.06]">
              {recentAnalyses.map((analysis, index) => {
                const score = getResumeScore(analysis);
                const match = getJobMatch(analysis);

                const title =
                  analysis.jobRole ||
                  analysis.originalName ||
                  "Resume Analysis";

                const analysisId = analysis._id || analysis.id;

                return (
                  <Link
                    key={analysisId || index}
                    to={
                      analysisId
                        ? `/analysis/${analysisId}`
                        : "/history"
                    }
                    className="flex flex-col justify-between gap-4 px-5 py-5 transition-colors hover:bg-white/[0.025] sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] text-zinc-300">
                        <FileText size={18} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-medium text-zinc-200">
                          {title}
                        </h3>

                        <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                          <Clock3 size={12} />
                          {formatDate(analysis.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 pl-[52px] sm:pl-0">
                      <div>
                        <p className="text-[10px] text-zinc-500">
                          Resume
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          {score !== null ? `${score}%` : "—"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] text-zinc-500">
                          Job Match
                        </p>

                        <p className="mt-1 text-sm font-semibold text-white">
                          {match !== null ? `${match}%` : "—"}
                        </p>
                      </div>

                      <ChevronRight size={17} className="text-zinc-600" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Career insights */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.065] to-white/[0.015] p-6">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.045] blur-[70px]" />

          <div className="relative">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-zinc-200">
              <Sparkles size={20} />
            </div>

            <p className="mt-6 text-[10px] font-medium tracking-[2px] text-zinc-500">
              CAREER INTELLIGENCE
            </p>

            <h2 className="mt-3 text-xl font-semibold leading-8 text-white">
              Small improvements.
              <br />
              Bigger opportunities.
            </h2>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Discover where your resume stands and identify the
              improvements that can make your next application stronger.
            </p>

            <Link
              to="/analyze"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-zinc-300"
            >
              Get new insights
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom section */}
      <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-medium tracking-[2px] text-zinc-500">
              KEEP MOVING FORWARD
            </p>

            <h2 className="mt-3 text-lg font-semibold text-white">
              Ready to improve your next application?
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              Run another analysis and discover your next opportunity.
            </p>
          </div>

          <Link
            to="/analyze"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.09]"
          >
            Start Analysis
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
