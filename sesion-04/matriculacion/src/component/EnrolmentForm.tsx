import { useActionState, useEffect, useRef, useState } from 'react';
import './EnrolmentForm.css';
import type { Student } from '../entities/Student';

interface EnrolmentFormProps {
    chosenProgram: string;
    currentEnrolments: number;
    onChangeEnrolments: (updateEnrolments: number) => void;
    onStudentChanged: (student: Student) => void;
    editingStudent?: Student;
    onCancelEditing: () => void;
    onPendingChange: (pending: boolean) => void;
}

type EnrolmentState = {
    error: string | null;
    message: string | null;
};

function EnrolmentForm(props: EnrolmentFormProps) {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [showMessage, setShowMessage] = useState(false);

    const editingStudentID = props.editingStudent?.id;
    const btnTitle = editingStudentID === undefined ? "Registrar" : "Actualizar";

    const nameInputRef = useRef<HTMLInputElement>(null);
    const shouldFocusName = useRef(false);

    const clearForm = (): void => {
        setFirstName("");
        setLastName("");
    };

    const handleCancel = (): void => {
        clearForm();
        setShowMessage(false);
        props.onCancelEditing();

        nameInputRef.current?.focus();
    };

    const handleSubmit = async (
        _previousState: EnrolmentState,
        data: FormData
    ): Promise<EnrolmentState> => {

        setShowMessage(true);

        const submittedFirstName = String(data.get("fname") ?? "").trim();
        const submittedLastName = String(data.get("lname") ?? "").trim();

        if (!submittedFirstName || !submittedLastName) {
            return {
                error: "Completa el nombre y los apellidos.",
                message: null
            };
        }

        await new Promise<void>((resolve) => {
            setTimeout(resolve, 1000);
        });

        const student: Student = {
            id: editingStudentID,
            firstName: submittedFirstName,
            lastName: submittedLastName,
            program: props.chosenProgram
        };

        if (editingStudentID === undefined) {
            props.onChangeEnrolments(props.currentEnrolments + 1);
        }

        props.onStudentChanged(student);

        clearForm();

        shouldFocusName.current = true;

        const message = editingStudentID === undefined
            ? `Bienvenido/a ${student.firstName} ${student.lastName}`
            : `Estudiante actualizado: ${student.firstName} ${student.lastName}`;

        return {
            error: null,
            message
        };
    };

    const [state, formAction, pending] = useActionState(
        handleSubmit,
        {
            error: null,
            message: null
        }
    );

    const { onPendingChange } = props;

    useEffect(() => {
        onPendingChange(pending);
    }, [pending, onPendingChange]);

    useEffect(() => {
        if (!pending && shouldFocusName.current) {
            nameInputRef.current?.focus();
            shouldFocusName.current = false;
        }
    }, [pending]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFirstName(props.editingStudent?.firstName ?? "");
        setLastName(props.editingStudent?.lastName ?? "");

        if (props.editingStudent) {
            setShowMessage(false);
        }
    }, [props.editingStudent]);

    return (

        <div>
            <form className="enrolForm" action={formAction}>

                <h1>Datos del estudiante - {props.chosenProgram}</h1>

                <label htmlFor="fname">Nombre:</label>

                <input
                    type="text"
                    id="fname"
                    name="fname"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    ref={nameInputRef}
                    disabled={pending}
                    required
                />

                <label htmlFor="lname">Apellidos:</label>

                <input
                    type="text"
                    id="lname"
                    name="lname"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    disabled={pending}
                    required
                />

                <div className="formActions">
                    <input
                        type="submit"
                        value={pending
                            ? editingStudentID === undefined
                                ? "Registrando..."
                                : "Actualizando..."
                            : btnTitle}
                        disabled={pending}
                    />

                    <button
                        type="button"
                        className="cancelButton"
                        onClick={handleCancel}
                        disabled={pending}
                    >
                        Cancelar
                    </button>
                </div>

                <div
                    id="studentMsg"
                    className={state.error ? "message error" : "message"}
                    aria-live="polite"
                >
                    {showMessage && !pending && (state.error ?? state.message)}
                </div>

            </form>
        </div>

    );

}

export default EnrolmentForm;