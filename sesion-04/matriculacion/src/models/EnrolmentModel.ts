import type { Student } from '../entities/Student';

export class EnrolmentModel {

    private students: Student[] = [];

    public getStudents(): Student[] {
        return this.students.map(student => ({ ...student }));
    }

    private generateUniqueID(): string {
        let id: string;

        do {
            id = crypto.randomUUID();
        } while (this.students.some(student => student.id === id));

        return id;
    }

    public addStudent(student: Student): Student {
        const newStudent: Student = {
            ...student,
            id: this.generateUniqueID()
        };

        this.students = [...this.students, newStudent];

        return { ...newStudent };
    }

    public updateStudent(student: Student): boolean {
        if (
            student.id === undefined ||
            !this.students.some(item => item.id === student.id)
        ) {
            return false;
        }

        this.students = this.students.map(item =>
            item.id === student.id
                ? { ...student }
                : item
        );

        return true;
    }

    public removeStudent(id: string): boolean {
        if (!this.students.some(student => student.id === id)) {
            return false;
        }

        this.students = this.students.filter(
            student => student.id !== id
        );

        return true;
    }
}