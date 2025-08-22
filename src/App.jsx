import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";

function App() {
  return (
    <div>
      <h1>Inside App Component</h1>
      <Routes>
        {/* Example routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<h2>Dashboard Page</h2>} />
        <Route path="/profile" element={<h2>Profile Page</h2>} />
        <Route path="*" element={<h2>404 Not Found (App)</h2>} />
      </Routes>
    </div>
  );
}

export default App;
