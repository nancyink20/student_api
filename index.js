const express = require("express");
const app = express();
const port = 3000;

app.use(express.json())

let students = [
  {id : 1, name : "samuel"},
  {id : 2, name : "junior" }

];

//fetching a specific student
app.get("/student/:id",(req, res) => {
  const {id} = req.params;
  const student = students.find(s => s.id === parseInt(id))
  if (!student){
    return res.status(404).json({error:"student NOT FOUND"})
  }
  res.json(student);
})

//create students
app.post("/student", (req, res) => {
  const {name,school}  = req.body;
  const newStudent = {id: students.length +1,name,school}
  students.push(newStudent);
  res.status(200).json(newStudent);
})

//Updating 
app.put("/student/:id", (req,res) =>{
 const id = parseInt(req.params.id);
 students = students.map(s.id === id ? {...s, ...req.body} : s);
 res.status(200).json({message:"student updated successfully"});
})

//Delete student
app.delete("/student/:id", (req,res) =>{
  const id = parseInt(id);
  students = students.filter(s => s.id !== id);
  res.status(200).json({message:"student deleted successfully"});
});

app.listen(port, () => {
  console.log(`Server is running on  http://localhost:${port}`);
});
