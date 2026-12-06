
import { useEffect, useState } from "react";
import {
  FileText,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  BarChart3,
  Target,
} from "lucide-react";
import { getMyResumes } from "../../services/resumeService";

export default function AnalyticsPage() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await getMyResumes();
        setResumes(response.resumes || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load analytics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const completed = resumes.filter(
    (resume) => resume.status === "completed"
  );

  const failed = resumes.filter(
    (resume) => resume.status === "failed"
  );

  const scores = completed
    .map((resume) => resume.overallScore)
    .filter((score) => typeof score === "number");

  const averageScore = scores.length
    ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length)
    : 0;

  const bestScore = scores.length ? Math.max(...scores) : 0;

  const scoreGroups = [
    { label: "Excellent", range: "80–100", min: 80, max: 100 },
    { label: "Good", range: "60–79", min: 60, max: 79 },
    { label: "Average", range: "40–59", min: 40, max: 59 },
    { label: "Needs improvement", range: "0–39", min: 0, max: 39 },
  ];

  const getPercentage = (count) =>
    completed.length ? (count / completed.length) * 100 : 0;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <LoaderCircle size={30} className="animate-spin text-zinc-400" />
        <p className="mt-4 text-sm text-zinc-500">
          Preparing your analytics...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card py-16 text-center">
        <AlertCircle className="mx-auto text-red-400" size={30} />
        <p className="mt-3 text-sm text-red-400">{error}</p>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Resumes",
      value: resumes.length,
      icon: FileText,
      description: "All uploaded resumes",
    },
    {
      label: "Average Score",
      value: `${averageScore}/100`,
      icon: TrendingUp,
      description: "Across scored analyses",
    },
    {
      label: "Best Score",
      value: `${bestScore}/100`,
      icon: Award,
      description: "Your highest resume score",
    },
    {
      label: "Completed",
      value: completed.length,
      icon: CheckCircle2,
      description: `${failed.length} failed analyses`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm text-zinc-500">
          <BarChart3 size={15} />
          <span>Workspace</span>
          <span>/</span>
          <span className="text-zinc-300">Analytics</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Analytics Overview
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Track your resume performance and improvement over time.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.label} className="glass-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-400">{stat.label}</p>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Icon size={19} className="text-zinc-300" />
                </div>
              </div>

              <p className="mt-5 text-3xl font-semibold text-white">
                {stat.value}
              </p>
              <p className="mt-2 text-xs text-zinc-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Score Distribution */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <Target size={19} className="text-zinc-300" />
          </div>
          <div>
            <h2 className="font-semibold text-white">
              Score Distribution
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Breakdown of your completed resume analyses.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {scoreGroups.map((group) => {
            const count = scores.filter(
              (score) => score >= group.min && score <= group.max
            ).length;

            const percentage = getPercentage(count);

            return (
              <div key={group.label}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-zinc-200">
                      {group.label}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Score: {group.range}
                    </p>
                  </div>

                  <p className="text-sm text-zinc-300">
                    {count} <span className="text-zinc-500">resumes</span>
                  </p>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-zinc-200 transition-all duration-700"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {completed.length === 0 && (
          <p className="mt-6 text-center text-sm text-zinc-500">
            Complete a resume analysis to see your score distribution.
          </p>
        )}
      </div>

      {/* Analysis Summary */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-400" size={21} />
            <h3 className="font-medium text-white">Successful Analyses</h3>
          </div>
          <p className="mt-5 text-4xl font-semibold text-white">
            {completed.length}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            Resume reports generated successfully.
          </p>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-red-400" size={21} />
            <h3 className="font-medium text-white">Failed Analyses</h3>
          </div>
          <p className="mt-5 text-4xl font-semibold text-white">
            {failed.length}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            Resume uploads where AI analysis failed.
          </p>
        </div>
      </div>
    </div>
  );
}
