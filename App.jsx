import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

const initialStudents = [
  {
    id: "ST001",
    name: "Abebe Kebede",
    course: "Full-Stack Web Development",
    email: "abebe.k@bootcamp.edu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Abebe"
  },
  {
    id: "ST002",
    name: "Sara Tadesse",
    course: "Frontend Development (React)",
    email: "sara.t@bootcamp.edu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sara"
  },
  {
    id: "ST003",
    name: "Dawit Mekonnen",
    course: "Backend Engineering (Python)",
    email: "dawit.m@bootcamp.edu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dawit"
  },
  {
    id: "ST004",
    name: "Hana Girma",
    course: "UI/UX & Frontend Design",
    email: "hana.g@bootcamp.edu",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hana"
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = initialStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header />
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;