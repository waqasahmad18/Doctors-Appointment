import React from "react";
import { Link } from "react-router-dom";
import Slider from "../components/Slider/Slider";
import Facility from "../components/static/Facility/Facility";
import ShortIntro from "../components/static/ShortIntro/ShortIntro";
import WhyChoose from "../components/static/WhyChoose/WhyChoose";
import ContactMessage from "../components/static/ContactMessage/ContactMessage";
import PatientReviews from "../components/static/PatientReview/PatientReviews";
import { useAdminAuth } from "../context/AdminAuthContext";
import "./Home.css";

const Home = () => {
  const { admin } = useAdminAuth();

  return (
    <main className="home-page">
      <div className="home-admin-bar">
        <Link
          to={admin ? "/home" : "/admin/login"}
          className="home-admin-btn"
        >
          Admin Dashboard
        </Link>
      </div>
      <Slider />
      <Facility />
      <ShortIntro />
      <WhyChoose />
      <PatientReviews />
      <ContactMessage />
    </main>
  );
};

export default Home;
