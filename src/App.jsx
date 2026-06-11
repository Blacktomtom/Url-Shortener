import React from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import { useState } from "react";

import Landing from "./pages/landing";
import Dashboard from "./pages/dashboard";
import Auth from "./pages/auth";
import Link from "./pages/link";

import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth user={user} setUser={setUser} />} />
        <Route
          path="/user/dashboard"
          element={<Dashboard user={user} setUser={setUser} />}
        />
        <Route path="/user/link/:id" element={<Link />} />
      </Routes>
      <Toaster richColors position="top-right" theme="dark" />
    </BrowserRouter>
  );
}
