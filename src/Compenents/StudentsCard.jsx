import { Bar, BarChart, Line, LineChart, XAxis, YAxis } from "recharts";

const StudentsCard = ({ data }) => {
  const markChartData = data.map((dt) => {
    const student = {
      id: dt.id,
      name: dt.name,
      math: dt.marks.math,
      english: dt.marks.english,
      science: dt.marks.science,
      history: dt.marks.history,
    };
//     const avg = (student.math + student.english + student.science + student.history) /4;
    //   console.log(avg);
    return student;
  });



  return <div className="grid grid-cols-1 gap-10 md:grid-cols-2 items-center mx-auto justify-around my-14 ">









<BarChart height={400} width={400} data={markChartData}>
  <XAxis dataKey="name"></XAxis>
  <YAxis ></YAxis>
  <Bar dataKey="math" fill="green"></Bar>
  <Bar dataKey="english" fill="yellow"></Bar>
  <Bar dataKey="science" fill="red"></Bar>
  <Bar dataKey="history" fill="blue"></Bar>

</BarChart>




<LineChart height={400} width={400} data={markChartData}>
    <XAxis dataKey="name"></XAxis>
  <YAxis ></YAxis>
  <Line  type="monotone" dataKey="math" stroke="green"></Line>
  <Line  type="monotone" dataKey="english" stroke="yellow"></Line>
  <Line  type="monotone" dataKey="science" stroke="red"></Line>
  <Line  type="monotone" dataKey="history" stroke="blue"></Line>


</LineChart>


  </div>;
};

export default StudentsCard;
