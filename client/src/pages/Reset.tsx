export default function ResetPassword() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 shadow-lg">
        <h2 className="text-center text-2xl font-bold text-gray-800">Reset Password</h2>
        <p className="text-center text-gray-500 text-sm">Enter your email and we'll send a link.</p>
        
        <input type="email" placeholder="Email Address" 
          className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />

        <button className="w-full rounded-lg bg-gray-800 p-3 font-semibold text-white transition hover:bg-black">
          Send Reset Link
        </button>
      </div>
    </div>
  );
}