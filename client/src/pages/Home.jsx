import React from "react";
import Slider from "../components/Slider/Slider";
import Facility from "../components/static/Facility/Facility";
import ShortIntro from "../components/static/ShortIntro/ShortIntro";
import WhyChoose from "../components/static/WhyChoose/WhyChoose";
import ContactMessage from "../components/static/ContactMessage/ContactMessage";
import PatientReviews from "../components/static/PatientReview/PatientReviews";
import "./Home.css";

const Home = () => {
  return (
    <main className="home-page">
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
