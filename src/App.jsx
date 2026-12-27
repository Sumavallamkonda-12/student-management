
import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import "./App.css";

function App() {
  const students = [
    {
      id: 1,
      name: "Suma",
      regNo: "230001",
      department: "Computer Science",
      cgpa: 9.2,
      status: "Excellent"
    },
    {
      id: 2,
      name: "Pujitha",
      regNo: "230002",
      department: "Information Technology",
      cgpa: 8.5,
      status: "Good"
    },
    {
      id: 3,
      name: "Jyoshna",
      regNo: "230003",
      department: "Computer Science",
      cgpa: 7.8,
      status: "Average"
    },
    {
      id: 4,
      name: "Bhuvana",
      regNo: "230004",
      department: "Electronics",
      cgpa: 9.5,
      status: "Excellent"
    }
  ];

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <h2>Student Academic Records</h2>
        <p className="subtitle">
          View student information and academic performance.
        </p>

        <StudentList
          students={students}
          onViewDetails={handleViewDetails}
        />
      </main>

      <StudentDetails
        student={selectedStudent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
