import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import Vesting from "./pages/Vesting";
import Form from "./pages/Form";
import VestingDashboard from "./pages/VestingDashboard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { WalletProvider } from "./context/WalletContext";
import ClaimDetailsPage from "./pages/ClaimDetailsPage";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import DAOProposals from "./pages/DAOProposals";

function App() {
  // ✅ State to hold connected wallet
  const [walletAddress, setWalletAddress] = useState(null);

  return (
    <>
      <WalletProvider>
        <BrowserRouter>
          {/* ✅ Pass callback so Navbar updates App state */}
          <Navbar
            onWalletConnect={(address) => setWalletAddress(address)}
            onWalletDisconnect={() => setWalletAddress(null)}
          />
          {/* <AdminLogin/> */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/admin-route" element={<AdminLogin />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />

            <Route path="/vesting" element={<Vesting />} />
            {/* ✅ Pass walletAddress as prop to VestingDashboard */}
            <Route
              path="/vesting-dashboard"
              element={<VestingDashboard walletAddress={walletAddress} />}
            />
            <Route path="/form" element={<Form />} />
            <Route path="/claim-details-page" element={<ClaimDetailsPage />} />
            <Route path="/dao-proposals" element={<DAOProposals/>} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </WalletProvider>
    </>
  );
}

export default App;
