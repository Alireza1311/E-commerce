import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useTheme } from "../context/ThemeContext";
import { Link } from "react-router-dom";
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,12}$/;

const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .matches(
      passwordRegex,
      "Password must be 6-12 chars, include upper, lower, number, and special char"
    )
    .required("Password is required"),
});

const SignUpSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .matches(
      passwordRegex,
      "Password must be 6-12 chars, include upper, lower, number, and special char"
    )
    .required("Password is required"),
});

export default function AuthForms() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const { theme, setTheme } = useTheme();

  const themeClasses = theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900";
  const cardClasses = theme === "dark" ? "bg-gray-800 shadow-xl" : "bg-white shadow-lg";
  const inputClasses = theme === "dark"
    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-300"
    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500";

  const handleLogin = async (values) => {
    try {
      const res = await axios.post("https://your-api.com/login", values);
      const { token } = res.data;
      localStorage.setItem("jwtToken", token);
      alert("Login successful!");
      window.location.reload();
    } catch (err) {
      alert("Login failed. Check your email and password.");
    }
  };

  const handleSignUp = async (values) => {
    try {
      await axios.post("https://your-api.com/signup", values);
      alert("Sign up successful! Please login.");
      setIsLogin(true);
    } catch (err) {
      alert("Sign up failed.");
    }
  };

  return (
    <>
    
    <Link 
      to="/" 
      className="absolute top-4 left-4 text-blue-500 hover:underline"
    >
      ← Home
    </Link>

      <div className={`flex items-center justify-center min-h-screen transition-colors duration-300 ${themeClasses}`}>
        <div className={`w-full max-w-md p-8 rounded-2xl transition-colors duration-300 ${cardClasses}`}>
          
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">{isLogin ? "Login" : "Sign Up"}</h2>
            <button
              onClick={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
              className="px-3 py-1 rounded-lg text-sm border cursor-pointer border-gray-400 hover:bg-gray-500/20 transition"
            >
              {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>

          {/* Forms */}
          {isLogin ? (
            <Formik
              initialValues={{ email: "", password: "" }}
              validationSchema={LoginSchema}
              onSubmit={handleLogin}
            >
              <Form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <Field
                    name="email"
                    type="email"
                    className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${inputClasses}`}
                    placeholder="Enter your email"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-400 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <div className="relative">
                    <Field
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${inputClasses}`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(prev => !prev)}
                      className="absolute right-2 top-2 text-sm text-gray-500"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <ErrorMessage name="password" component="div" className="text-red-400 text-sm" />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Login
                </button>
              </Form>
            </Formik>
          ) : (
            <Formik
              initialValues={{ firstName: "", lastName: "", email: "", password: "" }}
              validationSchema={SignUpSchema}
              onSubmit={handleSignUp}
            >
              <Form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">First Name</label>
                  <Field
                    name="firstName"
                    className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 ${inputClasses}`}
                    placeholder="Enter your first name"
                  />
                  <ErrorMessage name="firstName" component="div" className="text-red-400 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Name</label>
                  <Field
                    name="lastName"
                    className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 ${inputClasses}`}
                    placeholder="Enter your last name"
                  />
                  <ErrorMessage name="lastName" component="div" className="text-red-400 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <Field
                    name="email"
                    type="email"
                    className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 ${inputClasses}`}
                    placeholder="Enter your email"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-400 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Password</label>
                  <div className="relative">
                    <Field
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 ${inputClasses}`}
                      placeholder="Choose a password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(prev => !prev)}
                      className="absolute right-2 top-2 text-sm text-gray-500"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <ErrorMessage name="password" component="div" className="text-red-400 text-sm" />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Sign Up
                </button>
              </Form>
            </Formik>
          )}

          {/* Switch Form */}
          <button
            className="mt-4 w-full text-sm text-blue-400 hover:underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Go to Sign Up" : "Go to Login"}
          </button>
        </div>
      </div>
    </>
  );
}
