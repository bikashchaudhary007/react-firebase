import React, { useState } from "react";
import { getDatabase, ref, set, update } from "firebase/database";
import { app } from "../Firebase";
import { useLocation, useNavigate } from "react-router-dom";

const UpdateStudent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState(location.state[1].studentName);
  const [admNo, setAdmNo] = useState(location.state[0]);
  const [phone, setPhone] = useState(location.state[1].phone);


  const submitHandler = (event) => {
    event.preventDefault();
    const db = getDatabase(app);
   const  studentRef = ref(db,"students/" + admNo)
   update(studentRef,{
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
      <h1>Update Student</h1>

      <form onSubmit={submitHandler}>
        <input
          value={admNo}
          onChange={(e) => setAdmNo(e.target.value)}
          type="text"
          placeholder="Admission No"
          disabled
          required
        />
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Student Name"
          required
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="number"
          placeholder="Phone Number"
          required
        />
        <button type="submit">Update Student</button>
      </form>
    </div>
  );
};

export default UpdateStudent;
