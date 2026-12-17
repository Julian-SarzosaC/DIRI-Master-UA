import { useState } from 'react';
import EnrolmentForm from './component/EnrolmentForm';
import EnrolList from './component/EnrolList/EnrolList';
import type { Student } from './entities/Student';
import type { FormEvent } from 'react';
import './App.css';

function App() {
  const [program, setProgram] = useState("UG");

  const [ugEnrolmentData, setUgEnrolmentData] = useState(0)
  const [pgEnrolmentData, setPgEnrolmentData] = useState(0)
  const [student, setStudent] = useState<Student>();
  const [editingStudent, setEditingStudent] = useState<Student>();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProgramChange = (
    event: FormEvent<HTMLDivElement>
  ) => {
    const input = event.target as HTMLInputElement;
    setProgram(input.value);
  };

  const handleChangeEnrolments = (updateEnrolments: number) => {
    if (program === "UG") {
      setUgEnrolmentData(updateEnrolments);
    } else {
      setPgEnrolmentData(updateEnrolments);
    }
  };

  const handleStudentChanged = (updatedStudent: Student): void => {
    if (
      editingStudent &&
      editingStudent.id === updatedStudent.id &&
      editingStudent.program !== updatedStudent.program
    ) {
      if (editingStudent.program === "UG") {
        setUgEnrolmentData(prev => prev - 1);
        setPgEnrolmentData(prev => prev + 1);
      } else {
        setPgEnrolmentData(prev => prev - 1);
        setUgEnrolmentData(prev => prev + 1);
      }
    }

    setStudent(updatedStudent);
    setEditingStudent(undefined);
  };

  const handleCancelEditing = (): void => {
    setEditingStudent(undefined);
  };

  const selectEnrolmentData = (): number => {
    return program === "UG" ? ugEnrolmentData : pgEnrolmentData;
  };

  const handleStudentRemoved = (student: Student): void => {
    if (student.program === "UG") {
      setUgEnrolmentData(prev => prev - 1);
    } else {
      setPgEnrolmentData(prev => prev - 1);
    }

    if (editingStudent?.id === student.id) {
      setEditingStudent(undefined);
    }
  };

  const handleStudentEditing = (student: Student): void => {
    setProgram(student.program);
    setEditingStudent({ ...student });
  };

  return (
    <div className="App">
      <div className="programSelector">

        <h2>Programa académico</h2>

        <p>Selecciona el tipo de estudios:</p>

        <div className="programOptions"
          onChange={handleProgramChange}>

          <label className="programOption">
            <input
              type="radio"
              name="program"
              value="UG"
              checked={program === "UG"}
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
              disabled={isProcessing}
            />

            <span>Postgrado</span>
          </label>

        </div>

        <div className="enrolmentCounter">
          Matriculaciones actuales: {selectEnrolmentData()}
        </div>

      </div>
      <div>
        <EnrolmentForm
          chosenProgram={program}
          onChangeEnrolments={handleChangeEnrolments}
          currentEnrolments={selectEnrolmentData()}
          onStudentChanged={handleStudentChanged}
          editingStudent={editingStudent}
          onCancelEditing={handleCancelEditing}
          onPendingChange={setIsProcessing}
        />
        <EnrolList
          student={student}
          onStudentRemoved={handleStudentRemoved}
          onStudentEditing={handleStudentEditing}
          isProcessing={isProcessing}
        />
      </div>
    </div>
  );
};

export default App;