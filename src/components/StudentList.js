import React, { useEffect, useState } from 'react'
import { getDatabase, onValue, ref, remove, set } from "firebase/database";
import { app } from "../Firebase";
import { useNavigate } from 'react-router-dom';

const StudentList = () => {
    const [studentData, setStudentData] = useState(null);
    const db = getDatabase(app);
    const navigate = useNavigate();

    useEffect(() => {
        const studentRef = ref(db, 'students/');
        onValue(studentRef, (snapshot) => {
          const data = snapshot.val();
          setStudentData(data);
        });
    }, []);

    const deleteStudent = (key) => {
        const studentRef = ref(db, 'students/' + key)
        remove(studentRef)
        .then(() => {
            // Successfully deleted
            console.log("Student deleted");
        })
        .catch((error) => {
            console.error("Error deleting student: ", error);
        });
    }

    

  return (
    <div>
        <h1>Student List</h1>
        {studentData ? (
            Object.entries(studentData).map(([key,value]) => {
                return(
                <div key={key} style={{border:'1px solid black', margin:'10px', padding:'10px'}}>
                    <p><strong>Admission No:</strong> {key}</p>
                    <p><strong>Name:</strong> {value.studentName}</p>
                    <p><strong>Phone:</strong> {value.phone}</p>
                    <button 
                    onClick={() => deleteStudent(key)}
                    >Delete</button>
                    <button onClick={()=>{navigate('/dashboard/updateStudent',{state:[key,value]})}}>Update</button>
                </div>
                )
})
        ) : (
            <p>No student data available.</p>
        )}
    </div>
  )
}

export default StudentList
