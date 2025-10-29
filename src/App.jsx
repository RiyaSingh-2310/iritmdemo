import React from "react";
import { Layout } from "antd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HeaderBar from "./Components/Header.jsx";
import FooterSection from "./Components/Footer.jsx";

import HomePage from "./Pages/HomePage.jsx";
import AboutPage from "./Pages/AboutPage.jsx";
import FacilitiesPage from "./Pages/FacilitiesPage.jsx";
import ContactPage from "./Pages/ContactPage.jsx";

const { Content } = Layout;

const App = () => {
  return (
    <Router>
      <Layout style={{ backgroundColor: "#f5f7fa" }}>
        <HeaderBar />
        <Content style={{ padding: 0, margin: 0 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Content>
        <FooterSection />
      </Layout>
    </Router>
  );
};

export default App;
