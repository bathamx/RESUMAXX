
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend email functionality will be connected later.
    setSubmitted(true);
  };

  return (
    <div>
      {!submitted ? (
        <>
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Forgot password?
            </h1>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              No worries! Enter your registered email address and
              we'll help you reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="input-glass !pl-11"
                />
              </div>
            </div>

            <button
              type="submit"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-200"
            >
              Send Reset Link
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </form>
        </>
      ) : (
        <div className="py-4 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.06]">
            <CheckCircle size={26} className="text-zinc-200" />
          </div>

          <h1 className="text-2xl font-semibold text-white">
            Check your inbox
          </h1>

          <p className="mt-3 text-sm leading-7 text-zinc-400">
            If an account exists for{" "}
            <span className="font-medium text-white">{email}</span>,
            password reset instructions will be sent there once
            email delivery is connected.
          </p>
        </div>
      )}

      <div className="mt-7 border-t border-white/10 pt-6 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
        >
          <ArrowLeft size={15} />
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
