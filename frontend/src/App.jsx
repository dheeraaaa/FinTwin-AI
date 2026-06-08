import { useState } from "react";
import Layout from "./components/Layout";
import { useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Goals from "./pages/Goals";
import Profile from "./pages/Profile";
import Simulator from "./pages/Simulator";
import Transactions from "./pages/Transactions";

const pages = {
  dashboard: Dashboard,
  profile: Profile,
  transactions: Transactions,
  goals: Goals,
  simulator: Simulator
};

export default function App() {
  const { isAuthenticated } = useAuth();
  const [page, setPage] = useState("dashboard");

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const Page = pages[page] || Dashboard;
  return (
    <Layout page={page} setPage={setPage}>
      <Page />
    </Layout>
  );
}

