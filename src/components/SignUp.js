import React, { useState } from "react";
import {getAuth, createUserWithEmailAndPassword}  from "firebase/auth";
import { app } from "../Firebase";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    // Handle sign-up logic here
    const auth = getAuth(app);
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        console.log("User signed up:", user);
        navigate("/login");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Error signing up:", errorCode, errorMessage);
      });
   
  };
  return (
    <div>
      <h1>Sign Up Page</h1>
      <form
        onSubmit={submitHandler}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "200px",
          justifyContent: "center",
          marginLeft: "20%",
          padding: "20px",
          border: "1px solid black",
          borderRadius: "10px",
        }}
      >
        <input onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder="Email" />
        <input onChange={(e)=>{setPassword(e.target.value)}}  type="password" placeholder="Password" />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;
