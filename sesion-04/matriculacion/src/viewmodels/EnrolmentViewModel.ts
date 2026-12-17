import type { Student } from '../entities/Student';
import { EnrolmentModel } from '../models/EnrolmentModel';

export interface EnrolmentSnapshot {
    students: Student[];
    program: string;
    editingStudent?: Student;
    isProcessing: boolean;
    ugEnrolmentData: number;
    pgEnrolmentData: number;
    currentEnrolments: number;
}

export class EnrolmentViewModel {

    private model = new EnrolmentModel();

    private program = "UG";
    private editingStudent?: Student;
    private isProcessing = false;

    private listeners = new Set<() => void>();

    private snapshot = this.createSnapshot();

    private createSnapshot(): EnrolmentSnapshot {
        const students = this.model.getStudents();

        const ugEnrolmentData = students.filter(
            student => student.program === "UG"
        ).length;

        const pgEnrolmentData = students.filter(
            student => student.program === "PG"
        ).length;

        return {
            students,
            program: this.program,
            editingStudent: this.editingStudent,
            isProcessing: this.isProcessing,
            ugEnrolmentData,
            pgEnrolmentData,
            currentEnrolments: this.program === "UG"
                ? ugEnrolmentData
                : pgEnrolmentData
        };
    }

    public getSnapshot = (): EnrolmentSnapshot => {
        return this.snapshot;
    };

    public subscribe = (listener: () => void): (() => void) => {
        this.listeners.add(listener);

        return () => {
            this.listeners.delete(listener);
        };
    };

    private notify(): void {
        this.snapshot = this.createSnapshot();

        this.listeners.forEach(listener => listener());
    }

    public changeProgram = (program: string): void => {
        if (
            this.isProcessing ||
            (program !== "UG" && program !== "PG")
        ) {
            return;
        }

        this.program = program;
        this.notify();
    };

    public editStudent = (student: Student): void => {
        if (this.isProcessing) {
            return;
        }

        const selectedStudent = this.model.getStudents().find(
            item => item.id === student.id
        );

        if (!selectedStudent) {
            return;
        }

        this.editingStudent = selectedStudent;
        this.program = selectedStudent.program;

        this.notify();
    };

    public cancelEditing = (): void => {
        if (this.isProcessing) {
            return;
        }

        this.editingStudent = undefined;

        this.notify();
    };

    public removeStudent = (student: Student): void => {
        if (this.isProcessing || student.id === undefined) {
            return;
        }

        if (this.model.removeStudent(student.id)) {

            if (this.editingStudent?.id === student.id) {
                this.editingStudent = undefined;
            }

            this.notify();
        }
    };

    public saveStudent = async (
        student: Student
    ): Promise<Student> => {

        if (this.isProcessing) {
            throw new Error("Hay una operación en curso.");
        }

        if (
            !student.firstName.trim() ||
            !student.lastName.trim()
        ) {
            throw new Error("Completa el nombre y los apellidos.");
        }

        if (student.program !== "UG" && student.program !== "PG") {
            throw new Error("Programa académico incorrecto.");
        }

        this.isProcessing = true;
        this.notify();

        try {
            await new Promise<void>(resolve => {
                setTimeout(resolve, 1000);
            });

            let savedStudent: Student;

            if (student.id === undefined) {
                savedStudent = this.model.addStudent(student);
            } else {
                if (!this.model.updateStudent(student)) {
                    throw new Error("No se encontró el estudiante.");
                }

                savedStudent = { ...student };
            }

            this.editingStudent = undefined;

            return savedStudent;

        } finally {
            this.isProcessing = false;
            this.notify();
        }
    };
}