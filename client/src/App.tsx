import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reset from "./pages/Reset";
import Header from "./pages/Header";
import Dashboard from "./pages/Dashboard";

import QuestionnairePage from "./pages/questionnaire/questionnairePage";
import SponsorEmploymentStatus from "./pages/questionnaire/eligibility_marital_intent_to_marry";
import EligibilityQuestionStatus from "./pages/questionnaire/eligibility-marital-status";


function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/users/sign_in" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset" element={<Reset />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
        path="/applications/:appId/questionnaire/:sectionSlug/:stepSlug"
        element={<QuestionnairePage />}
      />
      
        <Route
          path="/applications/:appId/questionnaire"
          element={<QuestionnairePage />}
        />
        <Route
          path="/applications/:appId/questionnaire/:step/sponsor-employment-status"
          element={<SponsorEmploymentStatus />}
        />
        <Route
          path="/applications/:appId/questionnaire/:step/eligibility-marital-status"
          element={<EligibilityQuestionStatus />}
        />

      <Route 
        path="/applications/:appId/questionnaire/:step/:slug" 
        element={<EligibilityQuestionStatus />}
      />

    <Route path="/eligibility/:questionKey" element={<EligibilityQuestionStatus />} />
    <Route path="/eligibility" element={<Navigate to="/eligibility/start" />} />

   <Route
  path="/applications/:applicationId/questionnaire/:step/:questionKey"
  element={<EligibilityQuestionStatus />}
/>




    <Route path="/" element={<Navigate to="/login" replace />} />
      
      </Routes>
    </BrowserRouter>
  );
}

export default App;
