import React, { useActionState, useEffect, useState } from 'react';
import analytics from '../utils/analytics';
import { loginAction } from '../actions/loginAction';

async function loginUser(prevState: any, formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");
  const isClient = typeof window !== 'undefined';
  const search = isClient ? window.location.search : '';

  // 1. Early Redirect for specific tracking/analytics params
  if (isClient && /([?&])ga_[^=&]+/.test(search)) {
    window.location.href = `/register${search}`;
    return { success: true };
  }

  try {
    const res = await fetch("http://localhost:5000/api/v1/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const result = await res.json();

    if (!res.ok) {
      return { error: result.message || "Invalid credentials" };
    }

    // Extracting nested data (token might be in data.token or root)
    const loginData = result.data || {};
    const token = result.token || loginData.token;

    if (!token) {
      return { error: "Authentication failed: No token provided." };
    }

    if (isClient) {
      localStorage.setItem("token", token);
      
      const { applicationId, sectionSlug, stepSlug } = loginData;
      
        if (applicationId) {
        sessionStorage.setItem("applicationId", applicationId.toString());
        }

      if (applicationId && sectionSlug) {
        const targetStep = stepSlug || 'sponsor-employment-status';
        window.location.href = `/applications/${applicationId}/questionnaire/${sectionSlug}/${targetStep}${search}`;
      } else {
        window.location.href = `/dashboard${search}`;
      }
    }

    return { success: true };
  } catch (err) {
    console.error("Login Error:", err);
    return { error: "Server connection failed. Please try again." };
  }
}

export default function Login() {
  const [queryString, setQueryString] = useState("");
  const [state, formAction, isPending] = useActionState(loginUser, null);

  useEffect(() => {
    setQueryString(window.location.search || "");
  }, []);

  const signupUrl = `/register${queryString}`;
  const forgotPasswordUrl = `/reset-password${queryString}`;

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-black">
      <main className="mx-auto mt-10 w-full max-w-[405px] px-4">
        <h2 className="mb-6 text-xl font-bold">Log In</h2>
        
        <form action={formAction} className="flex flex-col">
          {/* Email Field */}
          <div className="mb-[22px] flex flex-col gap-2">
            <label className="text-[15px] text-[#666666]" htmlFor="email">
              Email
            </label>
            <input 
              id="email"
              name="email" 
              type="email" 
              required 
              autoComplete="email"
              className="w-full border border-[#cccccc] p-[10px] outline-none transition-colors focus:border-black rounded-none" 
              placeholder="email@example.com"
            />
          </div>

          {/* Password Field */}
          <div className="mb-6 flex flex-col gap-2">
            <label className="text-[15px] text-[#666666]" htmlFor="password">
              Password (6 characters minimum)
            </label>
            <input 
              id="password"
              name="password" 
              type="password" 
              required 
              minLength={6}
              autoComplete="current-password"
              className="w-full border border-[#cccccc] p-[10px] outline-none transition-colors focus:border-black rounded-none" 
            />
          </div>

          {/* Error Message */}
          {state?.error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200">
              <p className="text-sm text-red-600 font-medium text-center">
                {state.error}
              </p>
            </div>
          )}

          <button 
            type="submit"
            disabled={isPending} 
            className="w-full bg-[#0D3D38] py-[15px] text-sm font-bold tracking-[0.1em] text-white transition-colors hover:bg-[#0a2e2a] disabled:bg-gray-400 rounded-none uppercase"
          >
            {isPending ? "Verifying..." : "Log In"}
          </button>

          <div className="mt-4 flex flex-col gap-4">
            <a 
              href={forgotPasswordUrl} 
              className="text-[14px] text-[#337ab7] hover:underline"
            >
              Forgot your password?
            </a>
            
            <div className="mt-2 border-t border-[#eeeeee] pt-5 text-[14px] text-[#666666]">
              Don't have a Boundless account?{" "}
              <a
                href={signupUrl}
                className="text-[#337ab7] hover:underline font-semibold"
              >
                Sign up
              </a>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}