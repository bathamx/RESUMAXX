
import AuthLayout from "../../components/auth/AuthLayout";
import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout subtitle="Let's get you back on track.">
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
