import { useState } from 'react';
import EnrolmentForm from './component/EnrolmentForm';
import type { FormEvent } from 'react';
import './App.css';

function App() {
  const [program, setProgram] = useState("UG");

  const [enrolmentData, setEnrolmentData] = useState(0)

  const handleProgramChange = (
    event: FormEvent<HTMLDivElement>
  ) => {
    const input = event.target as HTMLInputElement;
    setProgram(input.value);
  };

  const handleChangeEnrolments = (updateEnrolments: number) => {
    setEnrolmentData(updateEnrolments);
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
          Matriculaciones actuales: {enrolmentData}
        </div>

      </div>
      <div>
        <EnrolmentForm
          chosenProgram={program}
          onChangeEnrolments={handleChangeEnrolments}
          currentEnrolments={enrolmentData} />
      </div>
    </div>
  );
};

export default App;