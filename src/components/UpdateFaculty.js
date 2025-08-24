import React, { useState } from "react";
import { collection, addDoc, getFirestore, doc, updateDoc } from "firebase/firestore";
import { app } from "../Firebase";
import { useLocation, useNavigate } from "react-router-dom";

const UpdateFaculty = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState(location.state.facultyName);
  const [phone, setPhone] = useState(location.state.phone);



  const submitHandler = async (event) => {
    event.preventDefault();
    // Add logic to submit faculty data to Firebase
    const db = getFirestore(app);
    const docRef = doc(db, "faculty", location.state.id);
    try {
      await updateDoc(docRef, {
        facultyName: name,
        phone: phone,
      });
      navigate('/dashboard/facultyList');
    } catch (error) {
      console.error("Error updating document: ", error);
    }
  
  };
  return (
    <div>
      <h1>Update Faculty</h1>
      <form onSubmit={submitHandler}>
        <input
        value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Faculty Name"
          required
        />
        <input
        value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="number"
          placeholder="Phone number"
          required
        />
        <button type="submit">Update Faculty</button>
      </form>
    </div>
  );
};

export default UpdateFaculty;
