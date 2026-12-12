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

  const selectEnrolmentData = (): number => {
    return program === "UG" ? ugEnrolmentData : pgEnrolmentData;
  };

  const handleStudentRemoved = (student: Student): void => {
    if (student.program === "UG") {
      setUgEnrolmentData(prev => prev - 1);
    } else {
      setPgEnrolmentData(prev => prev - 1);
    }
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
              defaultChecked
            />

            <span>Grado</span>
          </label>

          <label className="programOption">
            <input
              type="radio"
              name="program"
              value="PG"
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
          onStudentChanged={setStudent}
        />
        <EnrolList student={student}
          onStudentRemoved={handleStudentRemoved} />
      </div>
    </div>
  );
};

export default App;