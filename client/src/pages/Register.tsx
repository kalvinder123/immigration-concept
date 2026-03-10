import React, { useState,  type FormEvent  } from 'react';
import analytics from '../utils/analytics';

async function registerUser(prevState: any, formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  const visa_category = formData.get("visa_category");
  const role = formData.get("role");

  try {
    const search = typeof window !== 'undefined' ? window.location.search || '' : '';
    if (/([?&])ga_[^=&]+/.test(search)) {
      window.location.href = `/register${search}`;
      return { success: true };
    }

    const res = await fetch("http://localhost:5000/api/v1/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, visa_category, role }),
    });

    const data = await res.json();
    if (!res.ok) return { error: data.message };

    const token = data.token || data.data?.token;

    if (token) {
      localStorage.setItem("token", token);
      analytics.trackEvent('sign_up', { method: 'site', visa_category: String(visa_category) });
      const currentQuery = window.location.search || "";
      const { applicationId, sectionSlug, stepSlug } = data.data;
      const defaultStep = 'sponsor-employment-status';
        if (applicationId) {
        sessionStorage.setItem("applicationId", applicationId);
        }
      if (applicationId && sectionSlug) {
        const target = stepSlug || defaultStep;
        window.location.href = `/applications/${applicationId}/questionnaire/${sectionSlug}/${target}${currentQuery}`;
      } else {
        window.location.href = `/dashboard${currentQuery}`;
      }
      return { success: true };
    }

    return { success: "Registered successfully! You can now login." };
  } catch (err) {
    return { error: "Server connection failed" };
  }
}

export default function Register() {
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      localStorage.setItem("token", token);
      window.location.href = "/dashboard";
    }
  }, []);

  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const currentSearch = typeof window !== 'undefined' ? window.location.search || '' : '';
  const loginUrl = `/login${currentSearch}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError(null);
    const formData = new FormData(e.currentTarget);
    const result = await registerUser(null, formData);
    setIsPending(false);
    if ((result as any)?.error) setError((result as any).error);
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-black">
      <main className="mx-auto mt-12 w-full max-w-[440px] px-6">
        <h2 className="mb-4 text-xl font-bold">Save Progress</h2>
        <p className="mb-8 text-[15px] leading-relaxed text-[#333333]">
          Secure your information, and continue making progress for free.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <input type="hidden" name="visa_category" value="marriage_green_card" />
          <input type="hidden" name="role" value="user" />

          <div className="mb-5 flex flex-col gap-2">
            <label className="text-[15px] text-[#333333]">Full Name</label>
            <input name="name" type="text" required className="w-full border border-[#cccccc] p-[10px] outline-none focus:border-black rounded-none" />
          </div>

          <div className="mb-5 flex flex-col gap-2">
            <label className="text-[15px] text-[#333333]">Email</label>
            <input name="email" type="email" required className="w-full border border-[#cccccc] p-[10px] outline-none focus:border-black rounded-none" />
          </div>
          
          <div className="mb-8 flex flex-col gap-2">
            <label className="text-[15px] text-[#333333]">Password (6 characters minimum)</label>
            <input name="password" type="password" required className="w-full border border-[#cccccc] p-[10px] outline-none focus:border-black rounded-none" />
          </div>

          <div className="mb-8 space-y-3">
            <div className="flex items-center gap-3">
              <input type="checkbox" required className="h-4 w-4 border-[#cccccc] rounded-none" />
              <span className="text-[14px] text-[#333333]">I agree to the Privacy Policy.</span>
            </div>
          </div>

          <button disabled={isPending} className="w-full bg-[#8da29d] py-[15px] text-sm font-bold tracking-[0.1em] text-white transition-opacity hover:opacity-90 disabled:bg-gray-300 rounded-none uppercase">
            {isPending ? "Saving..." : "Save Progress"}
          </button>

          <div className="mt-8 text-center text-[14px] text-[#333333]">
            Already have an application? <a href={loginUrl} className="text-[#337ab7] hover:underline">Log in</a>
          </div>

          {error && <p className="mt-4 text-center text-sm text-red-600 font-medium">{error}</p>}
        </form>
      </main>
    </div>
  );
}