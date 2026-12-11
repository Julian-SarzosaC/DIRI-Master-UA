import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import './EnrolmentForm.css';
import type { Student } from '../entities/Student';

interface EnrolmentFormProps {
    chosenProgram: string;
    currentEnrolments: number;
    onChangeEnrolments: (updateEnrolments: number) => void;
    onStudentChanged: (student: Student) => void;
}

function EnrolmentForm(props: EnrolmentFormProps) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [welcomeMessage, setWelcomeMessage] = useState("");

    const nameInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        setWelcomeMessage(`Bienvenido/a ${firstName} ${lastName}`);
        props.onChangeEnrolments(props.currentEnrolments + 1);
        const student: Student = {
            firstName: firstName,
            lastName: lastName,
            program: props.chosenProgram
        };
        props.onStudentChanged(student);
        event.currentTarget.reset();
        event.preventDefault();
    };

    return (

        <div>
            <form className="enrolForm" onSubmit={handleSubmit}>

                <h1>Datos del estudiante - {props.chosenProgram}</h1>

                <label htmlFor="fname">Nombre:</label>

                <input
                    type="text"
                    id="fname"
                    name="fname"
                    onBlur={(event) => setFirstName(event.target.value)}
                    ref={nameInputRef}
                />

                <label htmlFor="lname">Apellidos:</label>

                <input
                    type="text"
                    id="lname"
                    name="lname"
                    onBlur={(event) => setLastName(event.target.value)} />

                <input type="submit" value="Registrar" />

                <label id="studentMsg" className="message">{welcomeMessage}</label>

            </form>
        </div>

    );

}

export default EnrolmentForm;