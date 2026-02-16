import React from "react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="bg-gray-50 text-gray-800 font-inter scroll-smooth">

      {/* Navbar */}
      <nav className="fixed w-full bg-white shadow z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="font-montserrat text-2xl font-bold text-gray-900">My Classes</div>
          <div className="space-x-6 font-medium hidden md:flex">
            <a href="#hero" className="hover:text-yellow-400 transition">Home</a>
            <a href="#features" className="hover:text-yellow-400 transition">Features</a>
            <a href="#steps" className="hover:text-yellow-400 transition">How it Works</a>
            <a href="#cta" className="hover:text-yellow-400 transition">Get Started</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-12 pt-20 gap-12 bg-gray-50"
      >
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="font-montserrat text-5xl font-bold text-gray-900">
            Learn Anywhere, Anytime
          </h1>
          <p className="text-gray-600 text-lg md:text-xl max-w-lg mx-auto md:mx-0">
            Evening classes for students who can't attend physical lessons. Teachers can create courses, upload materials, and track progress seamlessly.
          </p>
          <div className="flex justify-center md:justify-start gap-4 flex-wrap">
            <button
              onClick={() => (window.location.href = "https://signup.myclasses.com/signup")}
              className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-md font-medium hover:bg-yellow-500 transition"
            >
              Sign Up Now
            </button>
            <button className="bg-gray-700 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition">
              Learn More
            </button>
          </div>
        </div>
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1584697964150-ec1b2c1d4b2e?auto=format&fit=crop&w=600&q=80"
            alt="My Classes LMS"
            className="rounded-lg shadow-xl mx-auto md:mx-0"
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 max-w-6xl mx-auto space-y-16">
        <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-center mb-12 text-gray-900">
          Why My Classes Works for You
        </h2>

        {/* Feature 1 */}
        <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg overflow-hidden border-l-8 border-yellow-400 hover:scale-105 transform transition">
          <div className="md:w-1/2 p-6 md:order-2 space-y-4">
            <h3 className="text-gray-900 font-bold text-2xl flex items-center gap-4">
              <span className="bg-yellow-400 text-gray-900 rounded-full w-10 h-10 flex items-center justify-center font-bold">1</span>
              Flexible Learning
            </h3>
            <p className="text-gray-600 text-sm">
              Attend classes from anywhere at any time — all online. Streamlined lessons, assignments, and progress tracking make learning effortless.
            </p>
          </div>
          <div className="md:w-1/2 md:order-1 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1596495577886-8c04f9a7f0e2?auto=format&fit=crop&w=600&q=80"
              alt="Flexible Learning"
              className="rounded-tr-lg rounded-br-lg object-cover w-full h-full md:h-64 transform rotate-1 hover:rotate-0 transition"
            />
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg overflow-hidden border-l-8 border-yellow-400 hover:scale-105 transform transition">
          <div className="md:w-1/2 p-6 space-y-4">
            <h3 className="text-gray-900 font-bold text-2xl flex items-center gap-4">
              <span className="bg-yellow-400 text-gray-900 rounded-full w-10 h-10 flex items-center justify-center font-bold">2</span>
              Easy Management
            </h3>
            <p className="text-gray-600 text-sm">
              Teachers can post courses, assignments, and track student performance easily. Organized dashboards keep everything in one place.
            </p>
          </div>
          <div className="md:w-1/2 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581091012184-d7bb1e77f5de?auto=format&fit=crop&w=600&q=80"
              alt="Easy Management"
              className="rounded-tr-lg rounded-br-lg object-cover w-full h-full md:h-64 transform -rotate-1 hover:rotate-0 transition"
            />
          </div>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg overflow-hidden border-l-8 border-yellow-400 hover:scale-105 transform transition">
          <div className="md:w-1/2 p-6 md:order-2 space-y-4">
            <h3 className="text-gray-900 font-bold text-2xl flex items-center gap-4">
              <span className="bg-yellow-400 text-gray-900 rounded-full w-10 h-10 flex items-center justify-center font-bold">3</span>
              Secure Payments
            </h3>
            <p className="text-gray-600 text-sm">
              Students pay safely online using M-Pesa or other trusted gateways. Your transactions and data are protected at all times.
            </p>
          </div>
          <div className="md:w-1/2 md:order-1 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=600&q=80"
              alt="Secure Payments"
              className="rounded-tr-lg rounded-br-lg object-cover w-full h-full md:h-64 transform rotate-1 hover:rotate-0 transition"
            />
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="steps" className="px-6 py-20 max-w-6xl mx-auto bg-gray-100 rounded-lg">
        <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-center mb-12 text-gray-900">
          How It Works
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((step) => {
            const titles = [
              "Teacher Creates Courses",
              "Students Enroll & Pay",
              "Access Lessons",
              "Track Progress"
            ];
            const descs = [
              "Set up courses, lessons, and assignments for students.",
              "Students sign up and pay securely to join courses.",
              "Students can view lessons and submit assignments online.",
              "Teachers monitor student performance in real-time."
            ];
            return (
              <div key={step} className="bg-white rounded-lg p-6 shadow-md flex flex-col items-center text-center hover:scale-105 transition">
                <div className="bg-yellow-400 text-gray-900 rounded-full w-12 h-12 flex items-center justify-center font-bold mb-4">{step}</div>
                <h3 className="font-semibold mb-2 text-gray-900">{titles[step - 1]}</h3>
                <p className="text-gray-600 text-sm">{descs[step - 1]}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-montserrat mb-4 text-gray-900">Ready to Start?</h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">
          Sign up as a teacher or enroll as a student and start learning today!
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button
            onClick={() => (window.location.href = 'https://signup.myclasses.com/signup')}
            className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-md font-medium hover:bg-yellow-500 transition"
          >
            Sign Up Now
          </button>
          <button className="bg-gray-700 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-100 py-12 mt-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-montserrat font-bold text-xl mb-2">My Classes</h3>
            <p className="text-gray-400 text-sm">
              Empowering students and teachers with a modern online learning experience.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-yellow-400"><Facebook className="w-5 h-5"/></a>
              <a href="#" className="hover:text-yellow-400"><Twitter className="w-5 h-5"/></a>
              <a href="#" className="hover:text-yellow-400"><Linkedin className="w-5 h-5"/></a>
              <a href="#" className="hover:text-yellow-400"><Instagram className="w-5 h-5"/></a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-yellow-400">Support</a></li>
              <li><a href="#" className="hover:text-yellow-400">Email</a></li>
              <li><a href="#" className="hover:text-yellow-400">Phone</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Careers</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-yellow-400">Open Positions</a></li>
              <li><a href="#" className="hover:text-yellow-400">Internships</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}