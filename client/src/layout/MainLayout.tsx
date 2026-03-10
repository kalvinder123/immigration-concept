import React from 'react';
import { Outlet, useParams, Link, useNavigate, useLocation } from 'react-router-dom';

export default function MainLayout() {
  const params = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // pull out whatever values are present; stepSlug might not be a param at all,
  // so we'll also derive it from the current pathname if needed.
  const { appId, sectionSlug } = params;

  // determine current step by looking at the last segment of the pathname
  // this works even when params.stepSlug is undefined because we use the URL.
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const currentStep = pathSegments[pathSegments.length - 1] || '';

  const steps = [
    { id: 'sponsor-employment-status', label: 'Employment Status' },
    { id: 'eligibility-marital-status', label: 'Current Employer' },
    { id: 'sponsor-children-under-21', label: 'Children Under 21' },
    { id: 'sponsor-dependents', label: 'Dependents' },
  ];

  // Logic to handle navigation for the "universal" button
  const handleContinue = () => {
    const stepOrder = steps.map(s => s.id);
    const currentIndex = stepOrder.indexOf(currentStep);

    if (currentIndex < stepOrder.length - 1 && appId && sectionSlug) {
      const nextStep = stepOrder[currentIndex + 1];
      navigate(`/applications/${appId}/questionnaire/${sectionSlug}/${nextStep}`);
    }
  };


  return (
    <div className="min-h-screen bg-[#F5F4F0] flex flex-col font-sans antialiased text-[#333]">
      <div className="flex-1 grid grid-cols-12 max-w-[1400px] mx-auto w-full px-10 py-12 gap-4">
        
        {/* LEFT SIDEBAR */}
        <aside className="col-span-2 pt-8">
          <div className="mb-10 pl-2">
            <p className="text-[#999] text-[11px] font-bold mb-2 uppercase tracking-tighter text-nowrap">92% done</p>
            <div className="w-full bg-[#E0E0E0] h-[1px] shadow-sm">
              <div className="bg-[#1B3B36] h-[1px] w-[92%] transition-all duration-500"></div>
            </div>
          </div>

          <div className="pl-2">
            <h3 className="text-[#E65100] text-[10px] font-black tracking-[0.2em] mb-6 flex items-center">SPONSOR *</h3>
            <ul className="space-y-4">
              {steps.map((s) => (
                <li key={s.id} className={`text-[10px] font-bold uppercase tracking-tight leading-relaxed transition-colors ${currentStep === s.id ? 'text-[#E65100]' : 'text-[#A0A0A0]'}`}>
                  <Link to={`/applications/${appId}/questionnaire/${sectionSlug}/${s.id}`} className="flex items-center">
                    {currentStep === s.id && <span className="mr-2 text-[12px]">●</span>}
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* CENTER CONTENT: Fixed to show button at bottom */}
        <main className="col-span-7 flex justify-center">
          <div className="bg-white border border-[#EBEBEB] shadow-sm p-16 w-full max-w-[720px] min-h-[750px] flex flex-col">
             
             {/* Content Area - Flex Grow pushes everything else down */}
             <div className="flex-grow w-full flex flex-col items-center">
                <Outlet />
             </div>

             {/* FIXED BOTTOM BUTTON */}
             <div className="mt-12 pt-8 border-t border-gray-50 flex flex-col items-center">
                <button 
                  onClick={handleContinue}
                  className="bg-[#1B3B36] text-white px-20 py-4 font-bold text-[11px] tracking-[0.25em] uppercase hover:bg-black transition-all shadow-md active:scale-95"
                >
                  CONTINUE ↓
                </button>
             </div>
          </div>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="col-span-3 space-y-4 pt-4 px-4">
          <button className="w-full border-[1.5px] border-black bg-white py-3 text-[10px] font-black tracking-[0.15em] uppercase hover:bg-black hover:text-white transition-all shadow-sm">
            Return to Dashboard
          </button>
          
          <div className="space-y-4 pt-4">
            <h4 className="font-bold text-[16px] text-[#222]">We're here to help</h4>
            {['Chat with us', 'Call 1-855-268-6353', 'Email Us'].map((label, i) => (
              <div key={label} className="bg-white border border-[#EEE] p-5 shadow-sm rounded-sm hover:border-gray-300 transition-colors">
                 <p className="text-[#2196F3] font-bold underline text-[14px] mb-1 cursor-pointer">{label}</p>
                 <p className={`text-[11px] font-bold uppercase tracking-tight ${i === 2 ? 'text-gray-400' : 'text-green-600'}`}>
                   ● {i === 2 ? 'Response in 12h' : 'Online now'}
                 </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}