"use client";

import { useRouter } from "next/navigation";
import SignUpForm from "@/components/auth/SignUpForm";

export default function SignUp() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push("/signin");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Create your AkbarPlatform account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Join our community of creators and innovators
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <SignUpForm onSuccess={handleSuccess} />
        </div>
      </div>
    </div>
  );
}
