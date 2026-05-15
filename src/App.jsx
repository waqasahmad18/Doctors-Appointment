import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import "./App.css";
import "./styles/toast.css";

import Navbar from "./components/Layout/Navbar/Navbar";
import Footer from "./components/Layout/Footer/Footer";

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

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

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
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;