import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import "./App.css";
import "./styles/toast.css";

import MainLayout from "./components/Layout/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import GalleryPage from "./pages/Gallery/GalleryPage";
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login";
import AllDoctors from "./pages/Doctors/AllDoctors";
import Appointments from "./pages/Doctors/Appointment";
import UserProfile from "./pages/User/UserProfile";
import MyAppointments from "./pages/User/MyAppointments";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AdminUsers from "./admin/AdminUsers";
import AdminDoctors from "./admin/AdminDoctors";
import AdminAppointments from "./admin/AdminAppointments";
import AdminMessages from "./admin/AdminMessages";
import AdminProtectedRoute from "./components/Admin/AdminProtectedRoute";

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <Toaster
          position="top-center"
          reverseOrder={false}
          containerClassName="app-toaster"
          toastOptions={{
            duration: 3500,
            style: {
              fontSize: "15px",
              padding: "12px 20px",
              maxWidth: "420px",
            },
          }}
        />

        <Toaster
          toasterId="message"
          position="top-center"
          containerClassName="app-toaster-message"
          toastOptions={{
            style: {
              background: "transparent",
              boxShadow: "none",
              padding: 0,
            },
          }}
        />

        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route element={<AdminProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/home" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/doctors" element={<AdminDoctors />} />
              <Route path="/admin/appointments" element={<AdminAppointments />} />
              <Route path="/admin/messages" element={<AdminMessages />} />
            </Route>
          </Route>

          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/doctors" element={<AllDoctors />} />
            <Route path="/doctors/:id" element={<Appointments />} />
            <Route
              path="/user/profile"
              element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user/appointments"
              element={
                <ProtectedRoute>
                  <MyAppointments />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
