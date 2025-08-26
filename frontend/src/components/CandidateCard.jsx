
import "../styles/candidate.css";

const CandidateCard = ({ candidate, onMoveToEmployee, onDelete }) => {
  const handleDownload = () => {
    window.open(`http://localhost:5000/uploads/${candidate.resume}`, "_blank");
  };

  return (
    <div className="candidate-card">
      <h3>{candidate.name}</h3>
      <p>Email: {candidate.email}</p>
      <p>Phone: {candidate.phone}</p>
      <p>Position: {candidate.position}</p>
      <div className="actions">
        <button onClick={handleDownload}>Download Resume</button>
        <button onClick={() => onMoveToEmployee(candidate._id)}>
          Move to Employee
        </button>
        <button onClick={() => onDelete(candidate._id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

export default CandidateCard;
