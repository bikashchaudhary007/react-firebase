import React from "react";
import { Link, Outlet } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";

const Dashboard = () => {
  const auth = getAuth();
  signOut(auth)
    .then(() => {
      console.log("User signed out successfully");
    })
    .catch((error) => {
      console.error("Error signing out:", error);
    });
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
      }}
    >
      {/* Side Menu */}
      <div
        style={{
          width: "20%",
          backgroundColor: "royalblue",
          height: "100vh",
          color: "white",
          padding: "20px",
        }}
      >
        <Link
          to="/dashboard/addStudent"
          style={{ color: "white", display: "block" }}
        >
          Add Student
        </Link>
        <Link
          to="/dashboard/studentList"
          style={{ color: "white", display: "block" }}
        >
          Student List
        </Link>
        <Link
          to="/dashboard/addFaculty"
          style={{ color: "white", display: "block" }}
        >
          Add Faculty
        </Link>
        <Link
          to="/dashboard/facultyList"
          style={{ color: "white", display: "block" }}
        >
          Faculty List
        </Link>
        <button onClick={signOut}>Sign Out</button>
      </div>

      {/* Main Content */}
      <div style={{ width: "80%", height: "100vh", padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
