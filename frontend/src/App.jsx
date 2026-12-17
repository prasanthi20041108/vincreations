import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import SiteLayout from './components/SiteLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import ComingSoonPage from './pages/ComingSoonPage.jsx'
import CelebritiesPage from './pages/CelebritiesPage.jsx'
import CategoryDestinationPage from './pages/CategoryDestinationPage.jsx'
import CelebrityProfilePage from './pages/CelebrityProfilePage.jsx'
import {
  AdvertisementRequestPage,
  CastingRequestPage,
  MembershipRenewalPage,
  RequestPaymentPage,
  TrackingPage,
} from './pages/RequestWorkflows.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import {
  AboutPage,
  AdvertisementsPage,
  CastingDirectoryPage,
  ContactPage,
  LegalPage,
  MembershipPage,
  LoginPage,
  NotFoundPage,
} from './pages/PublicPages.jsx'
import {
  ArtistRegistrationFlow,
  ArtistRegistrationScreen,
  BasicDetailsScreen,
  MembershipPlansScreen,
  PortfolioUploadScreen,
  ProfessionalInfoScreen,
  RegistrationSuccessScreen,
  ReviewSubmitScreen,
} from './pages/ArtistRegistrationFlow.jsx'

const loadArtistDashboardScreen = (screen) => lazy(
  () => import('./pages/ArtistDashboard.jsx').then((screens) => ({ default: screens[screen] })),
)
const ArtistDashboardLayout = loadArtistDashboardScreen('ArtistDashboardLayout')
const DashboardOverviewScreen = loadArtistDashboardScreen('DashboardOverviewScreen')
const ArtistProfileScreen = loadArtistDashboardScreen('ArtistProfileScreen')
const ArtistEditProfileScreen = loadArtistDashboardScreen('ArtistEditProfileScreen')
const ArtistPortfolioScreen = loadArtistDashboardScreen('ArtistPortfolioScreen')
const ArtistMembershipScreen = loadArtistDashboardScreen('ArtistMembershipScreen')
const ArtistEnquiriesScreen = loadArtistDashboardScreen('ArtistEnquiriesScreen')
const ArtistCastingCallsScreen = loadArtistDashboardScreen('ArtistCastingCallsScreen')
const ArtistApplicationsScreen = loadArtistDashboardScreen('ArtistApplicationsScreen')
const ArtistMessagesScreen = loadArtistDashboardScreen('ArtistMessagesScreen')
const ArtistNotificationsScreen = loadArtistDashboardScreen('ArtistNotificationsScreen')
const ArtistAnalyticsScreen = loadArtistDashboardScreen('ArtistAnalyticsScreen')
const ArtistSettingsScreen = loadArtistDashboardScreen('ArtistSettingsScreen')
const ArtistProfilePreviewScreen = loadArtistDashboardScreen('ArtistProfilePreviewScreen')
const ArtistDashboardNotFound = loadArtistDashboardScreen('ArtistDashboardNotFound')

const publicPages = [
]

function CategoryDestinationRoute() {
  const { categorySlug } = useParams()
  return <CategoryDestinationPage key={categorySlug} />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="admin/*" element={<AdminDashboard />} />
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="celebrities" element={<CelebritiesPage />} />
          <Route path="celebrities/:categorySlug/:artistSlug" element={<CelebrityProfilePage />} />
          <Route path="celebrities/:categorySlug" element={<CategoryDestinationRoute />} />
          <Route path="join" element={<ArtistRegistrationFlow />}>
            <Route index element={<ArtistRegistrationScreen />} />
            <Route path="basic-details" element={<BasicDetailsScreen />} />
            <Route path="professional-info" element={<ProfessionalInfoScreen />} />
            <Route path="portfolio" element={<PortfolioUploadScreen />} />
            <Route path="membership" element={<MembershipPlansScreen />} />
            <Route path="review" element={<ReviewSubmitScreen />} />
            <Route path="success" element={<RegistrationSuccessScreen />} />
          </Route>
          <Route
            path="artist"
            element={
              <Suspense fallback={<div className="artist-dashboard-loading">Loading your artist workspace…</div>}>
                <ArtistDashboardLayout />
              </Suspense>
            }
          >
            <Route index element={<DashboardOverviewScreen />} />
            <Route path="dashboard" element={<DashboardOverviewScreen />} />
            <Route path="profile" element={<ArtistProfileScreen />} />
            <Route path="edit-profile" element={<ArtistEditProfileScreen />} />
            <Route path="profile-preview" element={<ArtistProfilePreviewScreen />} />
            <Route path="portfolio" element={<ArtistPortfolioScreen />} />
            <Route path="membership" element={<ArtistMembershipScreen />} />
            <Route path="enquiries" element={<ArtistEnquiriesScreen />} />
            <Route path="casting-calls" element={<ArtistCastingCallsScreen />} />
            <Route path="applications" element={<ArtistApplicationsScreen />} />
            <Route path="messages" element={<ArtistMessagesScreen />} />
            <Route path="notifications" element={<ArtistNotificationsScreen />} />
            <Route path="analytics" element={<ArtistAnalyticsScreen />} />
            <Route path="settings" element={<ArtistSettingsScreen />} />
            <Route path="*" element={<ArtistDashboardNotFound />} />
          </Route>
          <Route path="membership" element={<MembershipPage />} />
          <Route path="membership/renew" element={<MembershipRenewalPage />} />
          <Route path="casting-request" element={<CastingRequestPage />} />
          <Route path="casting-request/tracking/:reference" element={<TrackingPage type="casting" />} />
          <Route path="advertisement-request" element={<AdvertisementRequestPage />} />
          <Route path="advertisement-request/payment/:reference" element={<RequestPaymentPage />} />
          <Route path="advertisement-request/tracking/:reference" element={<TrackingPage type="advertisement" />} />
          <Route path="casting" element={<CastingDirectoryPage />} />
          <Route path="advertisements" element={<AdvertisementsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<LegalPage title="Privacy policy" />} />
          <Route path="terms" element={<LegalPage title="Terms and conditions" />} />
          <Route path="login" element={<LoginPage />} />
          {publicPages.map(({ path, title }) => (
            <Route
              key={path}
              path={path}
              element={<ComingSoonPage title={title} />}
            />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
