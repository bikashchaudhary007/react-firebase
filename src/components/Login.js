import React, { useState } from "react";
import {getAuth, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider}  from "firebase/auth";
import { app } from "../Firebase";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = getAuth(app);

  const submitHandler = (e) => {
    e.preventDefault();
    // Handle sign-up logic here 
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in 
        const user = userCredential.user;
        console.log("User logged in:", user);
        navigate("/dashboard");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Error logging in:", errorCode, errorMessage);
      });

   
  };

  const loginWithGoogle = () => {
    // Handle Google sign-in logic here
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
    .then((result) => {
        navigate("/dashboard");
      console.log("Google sign-in successful:", result.user);
    })
    .catch((err) => {
      console.error("Error with Google sign-in:", err);
    });

  };
  return (
    <div>
      <h1>Login Page</h1>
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
        <button type="submit">Login</button>
        <br></br>
      </form>
       <button onClick={loginWithGoogle}>Login with Google</button>
    </div>
  );
};

export default Login;
