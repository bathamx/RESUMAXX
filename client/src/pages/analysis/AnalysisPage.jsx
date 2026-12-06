
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  CircleAlert,
  FileText,
  LoaderCircle,
  Lightbulb,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";

import { getResumeById } from "../../services/resumeService";

function ScoreCard({ title, score, icon: Icon, description }) {
  const validScore =
    typeof score === "number" ? Math.min(100, Math.max(0, score)) : 0;

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300">
          <Icon size={19} />
        </div>

        <span className="text-xs text-zinc-500">Out of 100</span>
      </div>

      <div className="mt-5 flex items-end gap-1">
        <span className="text-4xl font-semibold tracking-tight text-white">
          {validScore}
        </span>
        <span className="mb-1 text-sm text-zinc-500">/100</span>
      </div>

      <h3 className="mt-2 text-sm font-medium text-zinc-200">
        {title}
      </h3>

      <p className="mt-1 text-xs text-zinc-500">{description}</p>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full bg-white transition-all duration-700"
          style={{ width: `${validScore}%` }}
        />
      </div>
    </div>
  );
}

function InsightSection({ title, icon: Icon, items, type }) {
  const styles = {
    positive: "text-emerald-400",
    negative: "text-red-400",
    neutral: "text-zinc-300",
  };

  const itemStyles = {
    positive: "border-emerald-500/10 bg-emerald-500/[0.035]",
    negative: "border-red-500/10 bg-red-500/[0.035]",
    neutral: "border-white/[0.08] bg-white/[0.025]",
  };

  return (
    <section className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
          <Icon size={19} className={styles[type]} />
        </div>

        <h2 className="text-base font-semibold text-white">
          {title}
        </h2>
      </div>

      {items?.length ? (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={`${index}-${item}`}
              className={`flex items-start gap-3 rounded-xl border p-3 ${itemStyles[type]}`}
            >
              {type === "positive" ? (
                <CheckCircle2
                  size={16}
                  className="mt-0.5 shrink-0 text-emerald-400"
                />
              ) : type === "negative" ? (
                <CircleAlert
                  size={16}
                  className="mt-0.5 shrink-0 text-red-400"
                />
              ) : (
                <Lightbulb
                  size={16}
                  className="mt-0.5 shrink-0 text-zinc-400"
                />
              )}

              <p className="text-sm leading-6 text-zinc-300">
                {item}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-zinc-500">
          No information available.
        </p>
      )}
    </section>
  );
}

function SkillSection({ title, skills, type }) {
  const isPositive = type === "positive";

  return (
    <section className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
          <Target
            size={19}
            className={isPositive ? "text-emerald-400" : "text-amber-400"}
          />
        </div>

        <h2 className="text-base font-semibold text-white">{title}</h2>
      </div>

      {skills?.length ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={`${index}-${skill}`}
              className={`rounded-full border px-3 py-2 text-xs ${
                isPositive
                  ? "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-300"
                  : "border-amber-500/20 bg-amber-500/[0.06] text-amber-300"
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-zinc-500">
          No skills identified.
        </p>
      )}
    </section>
  );
}

export default function AnalysisPage() {
  const { id } = useParams();

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchAnalysis = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getResumeById(id);

        if (isMounted) {
          setResume(response.resume);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load this resume analysis."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchAnalysis();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <LoaderCircle className="animate-spin text-zinc-300" size={30} />
        <p className="text-sm text-zinc-500">
          Loading your resume analysis...
        </p>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/[0.05] text-red-400">
          <CircleAlert size={25} />
        </div>

        <h2 className="text-lg font-semibold text-white">
          Analysis unavailable
        </h2>

        <p className="mt-2 max-w-md text-sm text-zinc-500">
          {error || "We couldn't find this resume analysis."}
        </p>

        <Link
          to="/analyze"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
        >
          <ArrowLeft size={16} />
          Back to Analyzer
        </Link>
      </div>
    );
  }

  const analysis = resume.analysis;

  if (!analysis) {
    return (
      <div className="mx-auto max-w-3xl py-16 text-center">
        <Sparkles size={30} className="mx-auto text-zinc-400" />

        <h2 className="mt-5 text-xl font-semibold text-white">
          Analysis not available yet
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          This resume doesn't have a completed AI analysis.
        </p>

        <p className="mt-3 text-xs text-zinc-600">
          Current status: {resume.status}
        </p>

        <Link
          to="/analyze"
          className="bg-white !text-black hover:bg-zinc-200 px-6 py-3 rounded-full font-medium transition-colors"
        >
          Analyze another resume
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div>
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-xs text-zinc-500 transition hover:text-white"
        >
          <ArrowLeft size={15} />
          Back to Dashboard
        </Link>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[2px] text-zinc-500">
              <Sparkles size={14} />
              AI RESUME INTELLIGENCE
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Resume Analysis
            </h1>

            <p className="mt-2 text-sm text-zinc-400">
              AI-powered insights to help you improve your resume.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/[0.05] px-4 py-2 text-xs text-emerald-300 sm:self-auto">
            <CheckCircle2 size={14} />
            Analysis completed
          </div>
        </div>
      </div>

      {/* Resume information */}
      <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300">
            <FileText size={22} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-white">
              {resume.originalName}
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Target role: {resume.jobRole}
            </p>
          </div>
        </div>

        <div className="text-xs text-zinc-500">
          Analyzed on{" "}
          {new Date(resume.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
      </div>

      {/* Overall score */}
      <section className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/[0.035] blur-3xl" />

        <div className="relative flex flex-col items-center gap-7 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <div className="mb-3 flex items-center justify-center gap-2 text-xs font-medium tracking-[1.5px] text-zinc-500 sm:justify-start">
              <Award size={15} />
              OVERALL RESUME SCORE
            </div>

            <h2 className="text-5xl font-semibold tracking-tight text-white">
              {analysis.overallScore}
              <span className="text-xl text-zinc-500">/100</span>
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
              {analysis.profileStrength}
            </p>
          </div>

          <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-full border-[7px] border-white/10">
            <div className="text-center">
              <p className="text-3xl font-semibold text-white">
                {analysis.overallScore}%
              </p>
              <p className="mt-1 text-[10px] tracking-widest text-zinc-500">
                RESUME SCORE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Score cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ScoreCard
          title="ATS Compatibility"
          score={analysis.atsScore}
          icon={ShieldCheck}
          description="How well your resume works with ATS systems."
        />

        <ScoreCard
          title="Job Match"
          score={analysis.jobMatchScore}
          icon={BriefcaseBusiness}
          description="Alignment with your selected job role."
        />

        <ScoreCard
          title="Overall Score"
          score={analysis.overallScore}
          icon={TrendingUp}
          description="Your overall resume quality assessment."
        />
      </section>

      {/* Summary */}
      <section className="glass-card rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300">
            <Search size={19} />
          </div>

          <h2 className="text-base font-semibold text-white">
            Resume Summary
          </h2>
        </div>

        <p className="text-sm leading-7 text-zinc-400">
          {analysis.summary}
        </p>
      </section>

      {/* Strengths and weaknesses */}
      <section className="grid gap-5 lg:grid-cols-2">
        <InsightSection
          title="Your Strengths"
          icon={CheckCircle2}
          items={analysis.strengths}
          type="positive"
        />

        <InsightSection
          title="Areas to Improve"
          icon={XCircle}
          items={analysis.weaknesses}
          type="negative"
        />
      </section>

      {/* Skills */}
      <section className="grid gap-5 lg:grid-cols-2">
        <SkillSection
          title="Matched Skills"
          skills={analysis.matchedSkills}
          type="positive"
        />

        <SkillSection
          title="Missing Skills"
          skills={analysis.missingSkills}
          type="negative"
        />
      </section>

      {/* Keywords */}
      <section className="glass-card rounded-2xl p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300">
            <Search size={19} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-white">
              Keyword Match
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Relevant keywords identified in your resume.
            </p>
          </div>
        </div>

        {analysis.keywordMatch?.length ? (
          <div className="flex flex-wrap gap-2">
            {analysis.keywordMatch.map((keyword, index) => (
              <span
                key={`${index}-${keyword}`}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-300"
              >
                {keyword}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-zinc-500">
            No keywords identified.
          </p>
        )}
      </section>

      {/* Recommendations */}
      <InsightSection
        title="AI Recommendations"
        icon={Lightbulb}
        items={analysis.recommendations}
        type="neutral"
      />

      {/* Bottom action */}
      <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-zinc-500">
          Keep improving your resume with actionable feedback.
        </p>

        <Link
          to="/analyze"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.09]"
        >
          Analyze Another Resume
          <ArrowLeft size={15} className="rotate-180" />
        </Link>
      </div>
    </div>
  );
}
