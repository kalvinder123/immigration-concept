import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

interface ApplicationData {
  visa_category: string;
  section_name: string;
  user_id: number;
}

export default function QuestionnairePage() {
  const { appId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [application, setApplication] = useState<ApplicationData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/v1/applications/${appId}`);
        const result = await response.json();
        if (result.success) {
          setApplication(result.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [appId]);


 const handleContinue = async () => {
  try {
    const response = await fetch(`http://localhost:5000/api/v1/applications/${appId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        current_step_id: 2,
        status: 'eligibility-marital-status',
      })
    });

    if (response.ok) {
      
      navigate(`/applications/${appId}/questionnaire/mbgc_setup/eligibility-marital-status`);
    }
  } catch (err) {
    console.error("Database update failed. Check if server is running on port 5000.");
  }
};

  if (loading) return <div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center">Loading...</div>;
  return (
    <div className="min-h-screen bg-[#F8F6F1] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-[1100px] flex flex-col items-center -mt-[9px]">
        <main className="w-full bg-[#fdfcf9] border-[10px] border-white flex flex-col md:flex-row items-center py-16 px-10 md:px-20 shadow-sm">
          <div className="flex-1 flex justify-center">
             <img src="https://illustrations.popsy.co/gray/work-from-home.svg" alt="Illustration" className="w-full max-w-[340px]" />
          </div>
          <div className="flex-[1.2] text-center md:text-left">
            <h1 className="text-4xl md:text-[2.8rem] text-black font-[900] leading-[1.1] mb-5 tracking-tight">
              {/* Using visa_category from your SQL Join query */}
              Let’s confirm that you are eligible to apply for a {application?.visa_category || 'marriage green card'}.
            </h1>
            <p className="text-lg text-gray-500 font-medium">
              {application?.section_name || 'Answer a few questions to get started!'}
            </p>
          </div>
        </main>

        <footer className="mt-14">
          <button onClick={handleContinue} className="bg-[#007b8f] text-white flex items-center group shadow-lg">
            <span className="px-12 py-5 uppercase font-bold tracking-[0.2em] text-sm border-r border-white/10">Continue</span>
            <span className="px-6 py-5 group-hover:translate-y-1 transition-transform">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M7 13l5 5 5-5M12 18V6"/></svg>
            </span>
          </button>
        </footer>
      </div>
    </div>
  );
}