import { BrowserRouter, Routes, Route } from "react-router-dom";
import FloorPlan from "./pages/FloorPlan";
import OrderScreen from "./pages/OrderScreen";
import BillingScreen from "./pages/BillingScreen";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FloorPlan />} />
        <Route path="/order/:tableId" element={<OrderScreen />} />
        <Route path="/billing/:orderId" element={<BillingScreen />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
