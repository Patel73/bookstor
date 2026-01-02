import React from "react";
import Navbar from "../navbar";
import Footer from "../Footer";


const About = () => {
  return (
    <>
      <Navbar/>

      <div className="min-h-screen px-6 py-12 bg-base-200">
        <div className="max-w-5xl mx-auto bg-base-100 p-8 rounded-xl shadow-md">
          
          {/* Heading */}
          <h1 className="text-3xl font-bold text-center mb-6">
            About BookStore
          </h1>

          {/* Intro */}
          <p className="text-base-content text-lg mb-4">
            Welcome to <span className="font-semibold">BookStore</span>, a modern
            online platform designed to make learning and reading accessible
            for everyone. Our goal is to provide quality books and courses in
            one simple and user-friendly place.
          </p>

          {/* Mission */}
          <p className="text-base-content text-lg mb-4">
            Our mission is to help students and learners discover valuable
            books and courses easily. We believe that knowledge should be
            affordable, accessible, and enjoyable for all.
          </p>

          {/* Features */}
          <div className="mt-6">
            <h2 className="text-2xl font-semibold mb-3">What We Offer</h2>
            <ul className="list-disc list-inside space-y-2 text-base-content">
              <li>Browse and explore a variety of books and courses</li>
              <li>Access free learning resources</li>
              <li>User authentication with login and signup</li>
              <li>Clean, fast, and responsive user interface</li>
            </ul>
          </div>

          {/* About Developer */}
          <div className="mt-6">
            <h2 className="text-2xl font-semibold mb-3">About the Developer</h2>
            <p className="text-base-content text-lg">
              This project is developed by <span className="font-semibold">Nadim</span> as
              part of learning and improving full-stack web development skills
              using modern technologies like React, Tailwind CSS, and REST APIs.
            </p>
          </div>

          {/* Future Vision */}
          <div className="mt-6">
            <h2 className="text-2xl font-semibold mb-3">Future Vision</h2>
            <p className="text-base-content text-lg">
              In the future, we plan to add more advanced features such as
              personalized recommendations, advanced search, and an expanded
              library of learning resources.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;
