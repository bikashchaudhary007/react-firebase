import React, { useState } from "react";
import { getDatabase, ref, set } from "firebase/database";
import { app } from "../Firebase";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const [name, setName] = useState("");
  const [admNo, setAdmNo] = useState(null);
  const [phone, setPhone] = useState(null);
  const navigate = useNavigate();

  const submitHandler = (event) => {
    event.preventDefault();
    const db = getDatabase(app);
    set(ref(db, "students/" + admNo), {
      studentName: name,
      phone: phone,
    })
    .then(res=>{
      navigate('/dashboard/studentList')
    })
    .catch(err=>{
        console.log(err);
    })
  };

  return (
    <div>
      <h1>Add Student</h1>

      <form onSubmit={submitHandler}>
         <input
          onChange={(e) => setAdmNo(e.target.value)}
          type="text"
          placeholder="Admission No"
          required
        />
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Student Name"
          required
        />
        <input
          onChange={(e) => setPhone(e.target.value)}
          type="number"
          placeholder="Phone Number"
          required
        />
        <button type="submit">Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;
