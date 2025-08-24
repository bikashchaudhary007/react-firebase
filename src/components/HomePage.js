// src/pages/HomePage.js
import React from "react";
import { FaQuestionCircle } from "react-icons/fa";

const HomePage = () => {
  const recentQuestions = [
    "What is React JS?",
    "How to prepare for exams effectively?",
    "What is the future of AI?",
    "Best way to learn programming?",
    "How to stay productive while studying?",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-md py-4 px-8 flex justify-between items-center z-50">
        <div className="text-2xl font-bold text-blue-700 tracking-wide">
          Ask<span className="text-indigo-600">Me</span>
        </div>
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer transition">Home</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Questions</li>
          <li className="hover:text-blue-600 cursor-pointer transition">About</li>
          <li className="hover:text-blue-600 cursor-pointer transition">Contact</li>
        </ul>
        <div className="space-x-3">
          <button className="px-5 py-2 border border-blue-600 rounded-full text-blue-600 hover:bg-blue-50 transition">
            Login
          </button>
          <button className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow hover:opacity-90 transition">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 pt-28 md:pt-36 max-w-7xl mx-auto w-full">
        {/* Text Side */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Ask <span className="text-blue-600">Anything</span>, <br />
            Get <span className="text-indigo-600">Instant Answers</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Join thousands of learners & experts. Post your questions, explore knowledge, 
            and grow every day with the community.
          </p>
          <button className="mt-8 px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg rounded-full shadow-lg hover:scale-105 transition">
            Ask a Question
          </button>
        </div>

        {/* Image Side */}
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/706/706164.png"
            alt="Ask Me Illustration"
            className="w-96 drop-shadow-xl"
          />
        </div>
      </section>

      {/* Recent Questions */}
      <section className="mt-20 px-8 max-w-6xl mx-auto w-full">
        <h2 className="text-3xl font-semibold mb-8 text-gray-900 text-center">
          Recent Questions
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentQuestions.map((q, index) => (
            <div
              key={index}
              className="flex items-start p-5 bg-white rounded-2xl shadow-md hover:shadow-xl cursor-pointer transition transform hover:-translate-y-1"
            >
              <FaQuestionCircle className="text-blue-600 mr-4 mt-1" size={26} />
              <span className="text-gray-700 font-medium">{q}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 bg-white/80 backdrop-blur-md py-6 text-center text-gray-600 border-t">
        <p className="font-medium">
          © {new Date().getFullYear()} Ask Me App. All rights reserved.
        </p>
        <div className="flex justify-center space-x-6 mt-3 text-sm">
          <span className="hover:text-blue-600 cursor-pointer">Privacy</span>
          <span className="hover:text-blue-600 cursor-pointer">Terms</span>
          <span className="hover:text-blue-600 cursor-pointer">Support</span>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
