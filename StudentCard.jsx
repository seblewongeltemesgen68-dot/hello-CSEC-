function StudentCard({ student }) {
  return (
    <div className="student-card">
      <img
        src={student.avatar}
        alt={student.name}
        className="student-avatar"
      />
      <h3>{student.name}</h3>
      <p className="student-course">{student.course}</p>
      <p className="student-info">ID: {student.id}</p>
      <p className="student-info">{student.email}</p>
    </div>
  );
}

export default StudentCard;