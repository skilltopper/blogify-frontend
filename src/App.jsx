import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import BlogPage from './pages/BlogPage'
import { Route, Routes } from 'react-router-dom'
import BlogDetails from './pages/BlogDetailsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import CreateAccountPage from './pages/CreateAccountPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProtectedRoute from './components/ProtectedRoute'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateBlogPage from './pages/CreateBlogPage'
import UpdatePostPage from './pages/UpdateBlogPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'



const App = () => {
  return (
    <>
     <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/blogs" element={<BlogPage />} />
      <Route path="/blogs/:id" element={<BlogDetails />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route path="/create-account" element={
        <ProtectedRoute>
          <CreateAccountPage />
        </ProtectedRoute>
      } />

     <Route path="/login" element={
        <ProtectedRoute>
          <LoginPage />
        </ProtectedRoute>
     } />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      } />
 
      <Route path="/create-post" element={
        <ProtectedRoute>
          <CreateBlogPage />
        </ProtectedRoute>
      } />

      <Route path="/update-post/:id" element={
        <ProtectedRoute>
          <UpdatePostPage />
        </ProtectedRoute>
      } />
 
    </Routes>
     <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )}

export default App