import React, { use } from "react";
import StudentsCard from "./StudentsCard";

const Students = ({ StudentDatas }) => {
  const studentDatas = use(StudentDatas);
  const data = studentDatas.data;


  return (
    <div>
      <h1>Students Result Report</h1>
     
        <StudentsCard data={data}  ></StudentsCard>
    
    </div>
  );
};

export default Students;
