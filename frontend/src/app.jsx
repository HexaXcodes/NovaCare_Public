import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import { LanguageProvider } from "./context/LanguageContext"
import { ToastProvider } from "./context/ToastContext"
import ProtectedRoute from "./components/layout/ProtectedRoute"

import Landing from "./pages/Landing"
import AshaLogin from "./pages/auth/AshaLogin"
import PatientLogin from "./pages/auth/PatientLogin"
import DoctorLogin from "./pages/auth/DoctorLogin"

import AshaDashboard from "./pages/asha/Dashboard"
import NewPatient from "./pages/asha/NewPatient"
import PatientProfile from "./pages/asha/PatientProfile"
import ScreeningWizard from "./pages/asha/screening/ScreeningWizard"

import PatientDashboard from "./pages/patient/Dashboard"
import PatientReport from "./pages/patient/Report"
import DietAdvice from "./pages/patient/DietAdvice"
import PatientLayout from "./components/layout/PatientLayout"
import Profile from "./pages/patient/Profile"
import UpcomingCheckups from "./pages/patient/UpcomingCheckups"
import Medications from "./pages/patient/Medications"
import ScreeningHistory from "./pages/patient/ScreeningHistory"
import FamilyHealth from "./pages/patient/FamilyHealth"
import Settings from "./pages/patient/Settings"
import DigitalHealthCardPage from "./pages/patient/DigitalHealthCardPage"

import DoctorDashboard from "./pages/doctor/Dashboard"
import Heatmap from "./pages/doctor/Heatmap"
import PatientReview from "./pages/doctor/PatientReview"
import Campaigns from "./pages/doctor/Campaigns"
import RiskCalculator from "./pages/doctor/RiskCalculator"

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <ToastProvider>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login/patient" element={<PatientLogin />} />
              <Route path="/login/asha" element={<AshaLogin />} />
              <Route path="/login/doctor" element={<DoctorLogin />} />

              <Route path="/asha" element={<ProtectedRoute allowedRole="asha"><AshaDashboard /></ProtectedRoute>} />
              <Route path="/asha/new-patient" element={<ProtectedRoute allowedRole="asha"><NewPatient /></ProtectedRoute>} />
              <Route path="/asha/screening" element={<ProtectedRoute allowedRole="asha"><ScreeningWizard /></ProtectedRoute>} />
              <Route path="/asha/screening/:patientId" element={<ProtectedRoute allowedRole="asha"><ScreeningWizard /></ProtectedRoute>} />
              <Route path="/asha/patient/:patientId" element={<ProtectedRoute allowedRole="asha"><PatientProfile /></ProtectedRoute>} />

              {/* Nested Patient Routes */}
              <Route path="/patient" element={<ProtectedRoute allowedRole="patient"><PatientLayout /></ProtectedRoute>}>
                <Route index element={<PatientDashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="checkups" element={<UpcomingCheckups />} />
                <Route path="medications" element={<Medications />} />
                <Route path="diet" element={<DietAdvice />} />
                <Route path="history" element={<ScreeningHistory />} />
                <Route path="family" element={<FamilyHealth />} />
                <Route path="settings" element={<Settings />} />
                <Route path="health-card" element={<DigitalHealthCardPage />} />
              </Route>
              <Route path="/patient/report/:sessionId" element={<ProtectedRoute allowedRole="patient"><PatientReport /></ProtectedRoute>} />

              <Route path="/doctor" element={<ProtectedRoute allowedRole="doctor"><DoctorDashboard /></ProtectedRoute>} />
              <Route path="/doctor/heatmap" element={<ProtectedRoute allowedRole="doctor"><Heatmap /></ProtectedRoute>} />
              <Route path="/doctor/patients" element={<ProtectedRoute allowedRole="doctor"><PatientReview /></ProtectedRoute>} />
              <Route path="/doctor/campaigns" element={<ProtectedRoute allowedRole="doctor"><Campaigns /></ProtectedRoute>} />
              <Route path="/doctor/risk-calc" element={<ProtectedRoute allowedRole="doctor"><RiskCalculator /></ProtectedRoute>} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </ToastProvider>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
