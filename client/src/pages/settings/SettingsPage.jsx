
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserRound,
  Mail,
  ShieldCheck,
  LockKeyhole,
  LogOut,
  Save,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function SettingsPage() {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Update profile
  const handleSave = async (e) => {
    e.preventDefault();

    setMessage("");

    if (name.trim().length < 2) {
      setMessage("Name must contain at least 2 characters.");
      setMessageType("error");
      return;
    }

    if (name.trim().length > 50) {
      setMessage("Name cannot exceed 50 characters.");
      setMessageType("error");
      return;
    }

    setIsSaving(true);

    try {
      const response = await updateProfile({
        name: name.trim(),
      });

      setName(response.user.name);
      setMessage(response.message || "Profile updated successfully!");
      setMessageType("success");
    } catch (error) {
  console.error("PROFILE UPDATE ERROR:", error);

  console.log("Error response:", error.response?.data);
  console.log("Status code:", error.response?.status);

  setMessage(
    error.response?.data?.message ||
      error.message ||
      "Unable to update profile."
  );

  setMessageType("error");
} finally {
      setIsSaving(false);
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-sm text-zinc-500">
          <ShieldCheck size={15} />
          <span>Workspace</span>
          <span>/</span>
          <span className="text-zinc-300">Settings</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Settings
        </h1>

        <p className="mt-2 text-sm text-zinc-400">
          Manage your profile and account preferences.
        </p>
      </div>

      {/* Profile */}
      <section className="glass-card p-6 sm:p-8">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <UserRound size={21} className="text-zinc-300" />
          </div>

          <div>
            <h2 className="font-semibold text-white">
              Profile Information
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Your personal account details.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="max-w-2xl space-y-5">
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm text-zinc-400">
              Full Name
            </label>

            <div className="relative">
              <UserRound
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setMessage("");
                }}
                disabled={isSaving}
                maxLength={50}
                className="input-glass w-full !pl-10"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm text-zinc-400">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className="input-glass w-full cursor-not-allowed !pl-11 opacity-60"
              />
            </div>

            <p className="mt-2 text-xs text-zinc-600">
              Your registered email address cannot be changed here.
            </p>
          </div>

          {/* Success / Error Message */}
          {message && (
            <div
              role="status"
              className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
                messageType === "success"
                  ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-400"
                  : "border-red-400/20 bg-red-400/5 text-red-400"
              }`}
            >
              {messageType === "success" ? (
                <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
              ) : (
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
              )}

              <span>{message}</span>
            </div>
          )}

          {/* Save Button */}
          <button
            type="submit"
            disabled={isSaving}
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={16} />
                Save Changes
              </>
            )}
          </button>
        </form>
      </section>

      {/* Account Security */}
      <section className="glass-card p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <LockKeyhole size={21} className="text-zinc-300" />
          </div>

          <div>
            <h2 className="font-semibold text-white">
              Account Security
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Your account is protected using password hashing and
              authenticated API requests.
            </p>

            <p className="mt-3 text-xs text-zinc-500">
              Password management will be available when we implement the
              change-password feature.
            </p>
          </div>
        </div>
      </section>

      {/* Account Status */}
      <section className="glass-card flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/5">
            <CheckCircle2 size={21} className="text-emerald-400" />
          </div>

          <div>
            <h2 className="font-semibold text-white">
              Account Status
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Your account is currently active.
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-400">
          Active
        </span>
      </section>

      {/* Logout */}
      <section className="glass-card border-red-400/10 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-white">
              Sign Out
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Log out of your RESUMAXX account on this device.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-red-400/20 bg-red-400/5 px-5 py-3 text-sm font-medium text-red-400 transition hover:bg-red-400/10"
          >
            <LogOut size={16} />
            Log Out
          </button>
        </div>
      </section>
    </div>
  );
}
