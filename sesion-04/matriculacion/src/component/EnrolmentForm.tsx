import { useActionState, useEffect, useRef, useState } from 'react';
import './EnrolmentForm.css';
import type { Student } from '../entities/Student';

interface EnrolmentFormProps {
    chosenProgram: string;
    onStudentChanged: (student: Student) => Promise<Student>;
    editingStudent?: Student;
    onCancelEditing: () => void;
    isProcessing: boolean;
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

    const btnTitle = editingStudentID === undefined
        ? "Registrar"
        : "Actualizar";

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

        const submittedFirstName = String(
            data.get("fname") ?? ""
        ).trim();

        const submittedLastName = String(
            data.get("lname") ?? ""
        ).trim();

        if (!submittedFirstName || !submittedLastName) {
            return {
                error: "Completa el nombre y los apellidos.",
                message: null
            };
        }

        const student: Student = {
            id: editingStudentID,
            firstName: submittedFirstName,
            lastName: submittedLastName,
            program: props.chosenProgram
        };

        try {
            const savedStudent = await props.onStudentChanged(student);

            clearForm();

            shouldFocusName.current = true;

            const message = editingStudentID === undefined
                ? `Bienvenido/a ${savedStudent.firstName} ${savedStudent.lastName}`
                : `Estudiante actualizado: ${savedStudent.firstName} ${savedStudent.lastName}`;

            return {
                error: null,
                message
            };

        } catch (error) {
            return {
                error: error instanceof Error
                    ? error.message
                    : "No se pudo completar la operación.",
                message: null
            };
        }
    };

    const [state, formAction, pending] = useActionState(
        handleSubmit,
        {
            error: null,
            message: null
        }
    );

    const disabled = pending || props.isProcessing;

    useEffect(() => {
        if (!disabled && shouldFocusName.current) {
            nameInputRef.current?.focus();
            shouldFocusName.current = false;
        }
    }, [disabled]);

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
                    disabled={disabled}
                    required
                />

                <label htmlFor="lname">Apellidos:</label>

                <input
                    type="text"
                    id="lname"
                    name="lname"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    disabled={disabled}
                    required
                />

                <div className="formActions">

                    <input
                        type="submit"
                        value={disabled
                            ? editingStudentID === undefined
                                ? "Registrando..."
                                : "Actualizando..."
                            : btnTitle}
                        disabled={disabled}
                    />

                    <button
                        type="button"
                        className="cancelButton"
                        onClick={handleCancel}
                        disabled={disabled}
                    >
                        Cancelar
                    </button>

                </div>

                <div
                    id="studentMsg"
                    className={state.error ? "message error" : "message"}
                    aria-live="polite"
                >
                    {showMessage && !disabled && (state.error ?? state.message)}
                </div>

            </form>

        </div>
    );
}

export default EnrolmentForm;