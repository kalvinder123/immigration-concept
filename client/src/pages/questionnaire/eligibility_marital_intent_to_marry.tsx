import React, { useEffect, useState } from "react";
import api from "../../api/axios";

export default function EligibilityMaritalIntentToMarry() {
  const [step, setStep] = useState<number>(1);
  const [question, setQuestion] = useState<any>(null);
  const [options, setOptions] = useState<any[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");


  const applicationId = sessionStorage.getItem("applicationId");
  useEffect(() => {
    const fetchQuestion = async () => {
      if (!applicationId) {
        setError("Application ID not found. Please login again.");
        return;
      }

      try {
        setLoading(true);
        const res = await api.get(`/applications/questions/${step}`);
        const { question, options } = res.data;

        setQuestion(question || null);
        setOptions(options || []);
      } catch (err: any) {
        console.error("API ERROR:", err);
        setError("Failed to load question. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [step, applicationId]);

  const handleContinue = async () => {
    if (!selected) return;
    if (!applicationId) {
      setError("Application ID missing. Please login again.");
      return;
    }

    try {
      const payload = {
        application_id: applicationId,
        step: step,
        question_id: question?.id,
        question_key: question?.question_key,
        answer: selected,
      };

      console.log("Sending payload:", payload);

      const res = await api.post("/applications/answers", payload);

      if (res.status === 200) {
        setStep(step + 1);
        setSelected("");
        setError("");
      } else {
        setError("Unexpected response from server.");
      }
    } catch (err: any) {
      console.error("Save Error:", err);
      setError(err.response?.data?.message || "Failed to save answer.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] font-sans text-[#222] flex flex-col">
      <div className="flex flex-1">
        {/* LEFT SIDEBAR */}
        <aside className="w-[280px] border-r border-gray-100 p-10 flex flex-col items-center">
          <div className="mt-20 text-center">
            <h3 className="text-[15px] font-bold mb-6">Check Your Eligibility</h3>
            <div className="text-[13px] text-gray-400">Step {step}</div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 flex flex-col bg-white items-center pt-16 px-10">
          <div className="w-full max-w-[540px]">
            {/* HEADER */}
            <div className="flex flex-col items-center mb-10">
              <div className="w-12 h-12 rounded-full border border-black flex items-center justify-center mb-3">
                👤
              </div>
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1a3a3a]">
                Eligibility
              </p>
            </div>

            {/* QUESTION */}
            {loading ? (
              <p className="text-center text-gray-500">Loading question...</p>
            ) : question ? (
              <h2 className="text-[22px] font-normal text-center mb-8">
                {question.question}
              </h2>
            ) : (
              <p className="text-center text-red-500">No question available.</p>
            )}

            {/* OPTIONS */}
            <div className="border border-[#e0e0e0] rounded-sm divide-y divide-[#e0e0e0]">
              {options.length > 0 ? (
                options.map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center p-5 cursor-pointer hover:bg-gray-50"
                  >
                    <input
                      type="radio"
                      name={question?.question_key}
                      value={opt.option_value}
                      checked={selected === opt.option_value}
                      onChange={(e) => setSelected(e.target.value)}
                      className="w-4 h-4 accent-[#1a3a3a]"
                    />
                    <span className="ml-4 text-[16px]">{opt.option_label}</span>
                  </label>
                ))
              ) : (
                !loading && (
                  <p className="p-5 text-gray-500 text-center">
                    No options available for this question.
                  </p>
                )
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200">
                <p className="text-sm text-red-600 font-medium text-center">{error}</p>
              </div>
            )}

            {/* CONTINUE BUTTON */}
            <div className="mt-20 flex justify-center">
              <button
                onClick={handleContinue}
                disabled={!selected}
                className="bg-[#007b8f] text-white px-12 py-4 rounded-sm text-[11px] font-bold uppercase tracking-widest disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </div>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="w-[320px] p-8 border-l border-gray-100">
          <h4 className="text-[14px] font-bold mb-4">We're here to help</h4>
          <div className="space-y-6">
            <div>
              <p className="text-[13px] font-bold text-[#007b8f] underline cursor-pointer">
                💬 Chat with us
              </p>
              <p className="text-[11px] text-gray-500">6 am–10 pm PST</p>
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#007b8f] underline cursor-pointer">
                📞 Call 1-855-268-6353
              </p>
              <p className="text-[11px] text-gray-500">6 am–10 pm PST</p>
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#007b8f] underline cursor-pointer">
                ✉️ Email Us
              </p>
              <p className="text-[11px] text-gray-500">Response in 12 hours</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
