
import AuthLayout from "../../components/auth/AuthLayout";
import SignupForm from "../../components/auth/SignupForm";

export default function SignupPage() {
  return (
    <AuthLayout subtitle="Create an account and take control of your career.">
      <SignupForm />
    </AuthLayout>
  );
}
