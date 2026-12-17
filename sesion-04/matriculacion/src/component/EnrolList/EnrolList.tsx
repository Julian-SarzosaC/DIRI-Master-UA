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
    students: Student[];
    onStudentRemoved: (student: Student) => void;
    onStudentEditing: (student: Student) => void;
    isProcessing: boolean;
}

function EnrolList(props: EnrolListProps) {

    const columns: TableColumnDefinition<Student>[] = [

        createTableColumn<Student>({
            columnId: "firstName",
            renderHeaderCell: () => "Nombre",
            renderCell: (item) => item.firstName
        }),

        createTableColumn<Student>({
            columnId: "lastName",
            renderHeaderCell: () => "Apellidos",
            renderCell: (item) => item.lastName
        }),

        createTableColumn<Student>({
            columnId: "program",
            renderHeaderCell: () => "Estudios",
            renderCell: (item) => item.program
        }),

        createTableColumn<Student>({
            columnId: "actions",
            renderHeaderCell: () => "Acciones",
            renderCell: (item) => (
                <div className="studentActions">

                    <button
                        type="button"
                        className="editButton"
                        aria-label="Editar estudiante"
                        title="Editar estudiante"
                        onClick={() => props.onStudentEditing(item)}
                        disabled={props.isProcessing}
                    >
                        <FaEdit />
                    </button>

                    <button
                        type="button"
                        className="deleteButton"
                        aria-label="Eliminar estudiante"
                        title="Eliminar estudiante"
                        onClick={() => props.onStudentRemoved(item)}
                        disabled={props.isProcessing}
                    >
                        <FaTrashAlt />
                    </button>

                </div>
            )
        })
    ];

    return (
        <div className="enrolList">

            <h2>Estudiantes matriculados</h2>
            <p>Registro académico de estudiantes</p>

            <DataGrid
                items={props.students}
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