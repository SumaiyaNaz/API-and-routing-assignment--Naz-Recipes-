import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <div className="container-fluid  bg-dark fw-bold">
        <div className="container p-3 text-center">
          <p className="text-white ">
            © 2026 Naz Recipes. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer;
