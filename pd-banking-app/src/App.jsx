import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthForm from "./Authform";
import Dashboard from "./admin/Dashboard";
import AdminLayout from "./admin/AdminLayout";
import AddCustomer from "./admin/AddNewCust";
import AllCustomers from "./admin/AllCustomers";
import ProtectedRoute from "./ProtectedRoute";
import Logout from "./Logout";
import NotFound from "./NotFound"; 
import CustomerLogin from "./customer/CustomerLogin";
import CustomerLayout from "./customer/CustomerLayout";
import CustomerDashboard from "./customer/CustomerDashboard";
import SendMoney from "./customer/SendMoney";
import TransactionHistory from "./customer/TransactionHistory";
import Card from "./customer/Card";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route: Login */}
        <Route path="/admin" element={<AuthForm />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/" element={<CustomerLogin />} />


        {/* Protected Routes for admin */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="addcustomer" element={<AddCustomer />} />
            <Route path="ShowAllCustomers" element={<AllCustomers />} />
          </Route>
        </Route>
    {/* Protected Routes for customer */}
        <Route element={<ProtectedRoute />}>
          <Route path="/Customer" element={<CustomerLayout />}>
            <Route path="dashboard" element={<CustomerDashboard />} />
             <Route path="transfer" element={<SendMoney />} />
             <Route path="history" element={<TransactionHistory/>}/>
             <Route path="card" element={<Card/>}/>
            
          </Route>
        </Route>

        {/* 404 page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
