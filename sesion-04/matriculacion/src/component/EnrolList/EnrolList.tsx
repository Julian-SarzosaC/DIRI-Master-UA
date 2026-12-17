import { useEffect, useState } from 'react';
import {
    DataGrid,
    DataGridHeader,
    DataGridHeaderCell,
    DataGridBody,
    DataGridRow,
    DataGridCell,
    createTableColumn,
    type TableColumnDefinition
} from '@fluentui/react-components';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';
import type { Student } from '../../entities/Student';
import './EnrolList.css';

interface EnrolListProps {
    student?: Student;
    onStudentRemoved: (student: Student) => void;
    onStudentEditing: (student: Student) => void;
    isProcessing: boolean;
}

function generateUniqueID(students: Student[]): string {
    let id: string;

    do {
        id = crypto.randomUUID();
    } while (students.some(student => student.id === id));

    return id;
}

function EnrolList(props: EnrolListProps) {
    const [items, setItems] = useState<Student[]>([]);

    const handleDeleteStudent = (item: Student): void => {
        if (props.isProcessing) {
            return;
        }

        setItems(prev => prev.filter(student =>
            student.id !== item.id
        ));

        props.onStudentRemoved(item);
    };

    const handleEditStudent = (item: Student): void => {
        if (props.isProcessing) {
            return;
        }

        props.onStudentEditing(item);
    };

    const columns: TableColumnDefinition<Student>[] = [

        createTableColumn<Student>({
            columnId: 'firstName',
            renderHeaderCell: () => 'Nombre',
            renderCell: (item) => item.firstName
        }),
        createTableColumn<Student>({
            columnId: "lastName",
            renderHeaderCell: () => "Apellidos",
            renderCell: (item) => item.lastName,
        }),
        createTableColumn<Student>({
            columnId: "program",
            renderHeaderCell: () => "Estudios",
            renderCell: (item) => item.program,
        }),
        createTableColumn<Student>({
            columnId: 'actions',
            renderHeaderCell: () => 'Acciones',
            renderCell: (item) => (
                <div className="studentActions">
                    <button
                        type="button"
                        className="editButton"
                        aria-label="Editar estudiante"
                        title="Editar estudiante"
                        onClick={() => handleEditStudent(item)}
                        disabled={props.isProcessing}
                    >
                        <FaEdit />
                    </button>

                    <button
                        type="button"
                        className="deleteButton"
                        aria-label="Eliminar estudiante"
                        title="Eliminar estudiante"
                        onClick={() => handleDeleteStudent(item)}
                        disabled={props.isProcessing}
                    >
                        <FaTrashAlt />
                    </button>
                </div>
            )
        })
    ];

    useEffect(() => {
        if (props.student) {
            const editedStudent = props.student;

            if (editedStudent.id === undefined) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setItems(prev => {
                    const student: Student = {
                        ...editedStudent,
                        id: generateUniqueID(prev)
                    };

                    return [...prev, student];
                });
            } else {
                setItems(prev => prev.map(student =>
                    student.id === editedStudent.id
                        ? editedStudent
                        : student
                ));
            }
        }
    }, [props.student]);

    return (
        <div className="enrolList">
            <h2>Estudiantes matriculados</h2>
            <p>Registro académico de estudiantes</p>

            <DataGrid
                items={items}
                columns={columns}
                getRowId={(item) => item.id!}
            >
                <DataGridHeader>
                    <DataGridRow>
                        {({ renderHeaderCell }) => (
                            <DataGridHeaderCell>
                                {renderHeaderCell()}
                            </DataGridHeaderCell>
                        )}
                    </DataGridRow>
                </DataGridHeader>

                <DataGridBody<Student>>
                    {({ item, rowId }) => (
                        <DataGridRow<Student> key={rowId}>
                            {({ renderCell }) => (
                                <DataGridCell>
                                    {renderCell(item)}
                                </DataGridCell>
                            )}
                        </DataGridRow>
                    )}
                </DataGridBody>
            </DataGrid>
        </div>
    );
}

export default EnrolList;