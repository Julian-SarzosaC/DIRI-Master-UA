import { useState } from 'react';
import EnrolmentForm from './component/EnrolmentForm';
import type { ChangeEvent } from 'react';
import './App.css';

function App() {
  const [program, setProgram] = useState("UG");

  const [enrolmentData, setEnrolmentData] = useState(0)

  const handleProgramChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setProgram(event.target.value);
  };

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
              onChange={handleProgramChange}
            />

            <span>Grado</span>
          </label>

          <label className="programOption">
            <input
              type="radio"
              name="program"
              value="PG"
              checked={program === "PG"}
              onChange={handleProgramChange}
            />

            <span>Postgrado</span>
          </label>

        </div>

      </div>
      <div>
        <EnrolmentForm chosenProgram={program} onChangeEnrolments={setEnrolmentData} currentEnrolments={enrolmentData} />
      </div>
    </div>
  );
};

export default App;