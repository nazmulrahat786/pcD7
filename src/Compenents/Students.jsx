import React, { use } from "react";
import StudentsCard from "./StudentsCard";

const Students = ({ StudentDatas }) => {
  const studentDatas = use(StudentDatas);
  const data = studentDatas.data;


  return (
    <div className="flex flex-col justify-center items-center ">
      <h1 className="text-center font-bold text-2xl">Students Result Report</h1>
     
        <StudentsCard data={data}  ></StudentsCard>
    
    </div>
  );
};

export default Students;
