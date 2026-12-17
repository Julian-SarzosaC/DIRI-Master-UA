import { useState } from 'react';
import EnrolmentForm from './component/EnrolmentForm';
import EnrolList from './component/EnrolList/EnrolList';
import { EnrolmentViewModel } from './viewmodels/EnrolmentViewModel';
import { useEnrolment } from './hooks/useEnrolment';
import './App.css';

function App() {

  const [viewModel] = useState(
    () => new EnrolmentViewModel()
  );

  const {
    program,
    students,
    editingStudent,
    isProcessing,
    currentEnrolments
  } = useEnrolment(viewModel);

  return (
    <div className="App">

      <div className="programSelector">

        <h2>Programa académico</h2>

        <p>Selecciona el tipo de estudios:</p>

        <div className="programOptions">

          <label className="programOption">
            <input
              type="radio"
              name="program"
              value="UG"
              checked={program === "UG"}
              onChange={() => viewModel.changeProgram("UG")}
              disabled={isProcessing}
            />

            <span>Grado</span>
          </label>

          <label className="programOption">
            <input
              type="radio"
              name="program"
              value="PG"
              checked={program === "PG"}
              onChange={() => viewModel.changeProgram("PG")}
              disabled={isProcessing}
            />

            <span>Postgrado</span>
          </label>

        </div>

        <div className="enrolmentCounter">
          Matriculaciones actuales: {currentEnrolments}
        </div>

      </div>

      <div>
        <EnrolmentForm
          chosenProgram={program}
          onStudentChanged={viewModel.saveStudent}
          editingStudent={editingStudent}
          onCancelEditing={viewModel.cancelEditing}
          isProcessing={isProcessing}
        />

        <EnrolList
          students={students}
          onStudentRemoved={viewModel.removeStudent}
          onStudentEditing={viewModel.editStudent}
          isProcessing={isProcessing}
        />
      </div>

    </div>
  );
}

export default App;