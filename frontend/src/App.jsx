import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Feed from "./pages/Feed";
import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const logout = () => {
    localStorage.clear();
    setToken(null);
  };

  if (!token) {
    return (
      <div className="space-y-6">
        <Signup />
        <Login setToken={setToken} />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Navbar onLogout={logout} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <CreatePost />
              <Feed />
            </>
          }
        />

        <Route path="/profile" element={<Profile />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
