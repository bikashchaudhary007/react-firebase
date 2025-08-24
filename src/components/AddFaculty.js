import React, { useState } from "react";
import {collection, addDoc, getFirestore} from "firebase/firestore";
import { app } from "../Firebase";

const AddFaculty = () => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState(null);

    const submitHandler = async (event) => {
        event.preventDefault();
        console.log(name, phone);
        // Add logic to submit faculty data to Firebase
        const db = getFirestore(app);
        const docRef = await addDoc(collection(db, "faculty"), {
            facultyName: name,
            phone: phone
        });
        console.log("Doc ref: ", docRef);
        console.log("Document written with ID: ", docRef.id);
    };
  return (
    <div>
      <h1>Add Faculty</h1>
      <form onSubmit={submitHandler}>
        <input onChange={(e)=>setName(e.target.value)} type="text" placeholder="Faculty Name" required />
        <input  onChange={(e)=>setPhone(e.target.value)}  type="number" placeholder="Phone number" required />
        <button type="submit">Add Faculty</button>
      </form>
    </div>
  );
};

export default AddFaculty;
