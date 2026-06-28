import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';

// Layout
import AppLayout from '@/components/fineract/AppLayout';

// Pages
import Connection from '@/pages/Connection';
import Dashboard from '@/pages/Dashboard';
import Clients from '@/pages/Clients';
import ClientDetail from '@/pages/ClientDetail';
import Loans from '@/pages/Loans';
import LoanDetail from '@/pages/LoanDetail';
import Savings from '@/pages/Savings';
import SavingsDetail from '@/pages/SavingsDetail';
import Groups from '@/pages/Groups';
import GLAccounts from '@/pages/accounting/GLAccounts';
import JournalEntries from '@/pages/accounting/JournalEntries';
import GLClosures from '@/pages/accounting/GLClosures';
import FinancialMappings from '@/pages/accounting/FinancialMappings';
import LoanProducts from '@/pages/products/LoanProducts';
import SavingsProducts from '@/pages/products/SavingsProducts';
import Charges from '@/pages/products/Charges';
import Offices from '@/pages/organization/Offices';
import Staff from '@/pages/organization/Staff';
import Currencies from '@/pages/organization/Currencies';
import Funds from '@/pages/organization/Funds';
import Users from '@/pages/system/Users';
import Roles from '@/pages/system/Roles';
import Codes from '@/pages/system/Codes';
import DataTables from '@/pages/system/DataTables';
import ApiExplorer from '@/pages/ApiExplorer';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-slate-900">
        <div className="w-8 h-8 border-4 border-slate-700 border-t-emerald-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:id" element={<ClientDetail />} />
        <Route path="/loans" element={<Loans />} />
        <Route path="/loans/:id" element={<LoanDetail />} />
        <Route path="/savings" element={<Savings />} />
        <Route path="/savings/:id" element={<SavingsDetail />} />
        <Route path="/groups" element={<Groups />} />
        <Route path="/accounting/gl-accounts" element={<GLAccounts />} />
        <Route path="/accounting/journal-entries" element={<JournalEntries />} />
        <Route path="/accounting/closures" element={<GLClosures />} />
        <Route path="/accounting/financial-mappings" element={<FinancialMappings />} />
        <Route path="/products/loan" element={<LoanProducts />} />
        <Route path="/products/savings" element={<SavingsProducts />} />
        <Route path="/products/charges" element={<Charges />} />
        <Route path="/organization/offices" element={<Offices />} />
        <Route path="/organization/staff" element={<Staff />} />
        <Route path="/organization/currencies" element={<Currencies />} />
        <Route path="/organization/funds" element={<Funds />} />
        <Route path="/system/users" element={<Users />} />
        <Route path="/system/roles" element={<Roles />} />
        <Route path="/system/codes" element={<Codes />} />
        <Route path="/system/datatables" element={<DataTables />} />
        <Route path="/api-explorer" element={<ApiExplorer />} />
        <Route path="/connection" element={<Connection />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App