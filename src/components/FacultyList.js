import React, { use, useEffect, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
} from "firebase/firestore";
import { app } from "../Firebase";
import { useNavigate } from "react-router-dom";

const FacultyList = () => {
  const navigate = useNavigate();
  const [facultyData, setFacultyData] = useState(null);
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const db = getFirestore(app);
    const collectionRef = collection(db, "faculty");
    const docSnap = await getDocs(collectionRef);

    const data = docSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log("Data: ", data);
    setFacultyData(data);
  };

  const deleteFaculty = async (id) => {
    // Add logic to delete faculty data from Firebase
    console.log("Delete faculty with ID: ", id);
    const db = getFirestore(app);
    // Delete logic here
    const docRef = doc(db, "faculty", id);
    await deleteDoc(docRef);
    getData();
  };
  return (
    <div>
      <h1>Faculty List</h1>
      {/* Add logic to display faculty data */}
      {facultyData ? (
        facultyData.map((faculty) => {
          return (
            <div
              key={faculty.id}
              style={{
                border: "1px solid black",
                margin: "10px",
                padding: "10px",
              }}
            >
              <p>
                <strong>Name:</strong> {faculty.facultyName}
              </p>
              <p>
                <strong>Phone:</strong> {faculty.phone}
              </p>
              <button
                onClick={() => {
                  deleteFaculty(faculty.id);
                }}
              >
                Delete
              </button>
              <button onClick={()=>{navigate('/dashboard/updateFaculty',{state:faculty})}}>Update</button>
            </div>
          );
        })
      ) : (
        <p>No faculty data available.</p>
      )}
    </div>
  );
};

export default FacultyList;
