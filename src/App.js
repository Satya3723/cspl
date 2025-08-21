// App.js
import React from "react";
import AdminDashboard from "./AdminDashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <>
      <h1>Admin Panel - Course Management</h1>
      <AdminDashboard />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}
