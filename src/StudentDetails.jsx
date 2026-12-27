
import Modal from "./Modal";

function StudentDetails({ student, isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {student && (
        <>
          <h2 id="modal-title">Student Details</h2>

          <div className="details">
            <p>
              <strong>Name:</strong> {student.name}
            </p>

            <p>
              <strong>Register Number:</strong> {student.regNo}
            </p>

            <p>
              <strong>Department:</strong> {student.department}
            </p>

            <p>
              <strong>CGPA:</strong> {student.cgpa}
            </p>

            <p>
              <strong>Academic Status:</strong> {student.status}
            </p>
          </div>

          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close student details"
          >
            Close
          </button>
        </>
      )}
    </Modal>
  );
}

export default StudentDetails;
