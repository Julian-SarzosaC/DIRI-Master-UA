import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import './EnrolmentForm.css';
import type { Student } from '../entities/Student';

interface EnrolmentFormProps {
    chosenProgram: string;
    currentEnrolments: number;
    onChangeEnrolments: (updateEnrolments: number) => void;
    onStudentChanged: (student: Student) => void;
    editingStudent?: Student;
    onCancelEditing: () => void;
}

function EnrolmentForm(props: EnrolmentFormProps) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [welcomeMessage, setWelcomeMessage] = useState("");
    const [btnTitle, setBtnTitle] = useState("Registrar");
    const [editingStudentID, setEditingStudentID] = useState<string>();

    const nameInputRef = useRef<HTMLInputElement>(null);

    const clearForm = () => {
        setEditingStudentID(undefined);
        setFirstName("");
        setLastName("");
        setBtnTitle("Registrar");
        nameInputRef.current?.focus();
    };

    const handleCancel = (): void => {
        clearForm();
        setWelcomeMessage("");
        props.onCancelEditing();
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!firstName.trim() || !lastName.trim()) {
            setWelcomeMessage("Completa el nombre y los apellidos.");
            return;
        }

        const student: Student = {
            id: editingStudentID,
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            program: props.chosenProgram
        };

        if (editingStudentID === undefined) {
            props.onChangeEnrolments(props.currentEnrolments + 1);
            setWelcomeMessage(`Bienvenido/a ${student.firstName} ${student.lastName}`);
        } else {
            setWelcomeMessage(`Estudiante actualizado: ${student.firstName} ${student.lastName}`);
        }

        props.onStudentChanged(student);

        clearForm();
    };

    useEffect(() => {
        if (props.editingStudent) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setEditingStudentID(props.editingStudent.id);

            setFirstName(props.editingStudent.firstName);
            setLastName(props.editingStudent.lastName);
            setBtnTitle("Actualizar");
            setWelcomeMessage("");
        } else {
            setEditingStudentID(undefined);
            setFirstName("");
            setLastName("");
            setBtnTitle("Registrar");
        }
    }, [props.editingStudent]);

    return (

        <div>
            <form className="enrolForm" onSubmit={handleSubmit}>

                <h1>Datos del estudiante - {props.chosenProgram}</h1>

                <label htmlFor="fname">Nombre:</label>

                <input
                    type="text"
                    id="fname"
                    name="fname"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    ref={nameInputRef}
                    required
                />

                <label htmlFor="lname">Apellidos:</label>

                <input
                    type="text"
                    id="lname"
                    name="lname"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    required
                />

                <div className="formActions">
                    <input type="submit" value={btnTitle} />

                    <button
                        type="button"
                        className="cancelButton"
                        onClick={handleCancel}
                    >
                        Cancelar
                    </button>
                </div>

                <label id="studentMsg" className="message">{welcomeMessage}</label>

            </form>
        </div>

    );

}

export default EnrolmentForm;