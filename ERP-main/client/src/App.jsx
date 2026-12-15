// Declares the application routes and shared context providers.
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { Home } from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import BranchHeadLayout from './layouts/BranchHeadLayout.jsx';
import BranchHeadDashboard from './pages/branch-head/BranchHeadDashboard.jsx';
import BranchHeadPage from './pages/branch-head/BranchHeadPages.jsx';
import { BRANCH_HEAD_PAGES } from './config/branchHeadNav.js';
import AccountantLayout from './layouts/AccountantLayout.jsx';
import { ACCOUNTANT_PAGES } from './config/accountantNav.js';
import AccountantPanel from './pages/accountant/AccountantPanel.jsx';
import AdminOfficeLayout from './layouts/AdminOfficeLayout.jsx';
import { ADMIN_OFFICE_PAGES } from './config/adminOfficeNav.js';
import AdminOfficePanel from './pages/admin-office/AdminOfficePanel.jsx';
import StudentLayout from './layouts/StudentLayout.jsx';
import StudentPanel from './pages/student/StudentPanel.jsx';
import { STUDENT_NAV } from './config/studentNav.js';
import { ThemeProvider } from './theme/ThemeContext.jsx';
import './components/panel/panel-layout.css';
import './components/role-workspace.css';
import MarketingApp from './pages/marketing/MarketingApp.jsx';
import TeacherApp from './pages/teachingStaff/TeacherApp.jsx';
import OwnerApp from './pages/owner/OwnerApp.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
       <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/branch-head" element={<BranchHeadLayout />}>
              <Route index element={<BranchHeadDashboard />} />
              {BRANCH_HEAD_PAGES.filter((page) => page.path !== '/branch-head').map((page) => (
                <Route key={page.path} path={page.path.replace('/branch-head/', '')} element={<BranchHeadPage page={page.label} />} />
              ))}
            </Route>
            <Route path="/accountant" element={<AccountantLayout />}>
              {ACCOUNTANT_PAGES.map((page) => page.path === '/accountant'
                ? <Route key={page.path} index element={<AccountantPanel page={page.label} />} />
                : <Route key={page.path} path={page.path.replace('/accountant/', '')} element={<AccountantPanel page={page.label} />} />)}
            </Route>
            <Route path="/admin-office" element={<AdminOfficeLayout />}>
              {ADMIN_OFFICE_PAGES.map((page) => page.path === '/admin-office'
                ? <Route key={page.path} index element={<AdminOfficePanel page={page.label} />} />
                : <Route key={page.path} path={page.path.replace('/admin-office/', '')} element={<AdminOfficePanel page={page.label} />} />)}
            </Route>
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<StudentPanel page="home" />} />
              {STUDENT_NAV.filter((page) => page.key !== 'home').map((page) => (
                <Route key={page.path} path={page.path.replace('/student/', '')} element={<StudentPanel page={page.path.replace('/student/', '')} />} />
              ))}
            </Route>
            <Route path="/marketing/*" element={<MarketingApp />} />
            <Route path="/staff/*" element={<TeacherApp />} />
            <Route path="/owner/*" element={<OwnerApp />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
       </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
