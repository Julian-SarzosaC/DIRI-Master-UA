import type { FC } from 'react';
import { FiCheck } from 'react-icons/fi';

import type { Videojuego } from '../models/VideojuegoModel';

interface ListaVideojuegosProps {
    videojuegos: Videojuego[];
    seleccionadoId?: string;
    onSeleccionar: (id: string) => void;
}

const ListaVideojuegos: FC<ListaVideojuegosProps> = ({
    videojuegos,
    seleccionadoId,
    onSeleccionar
}) => {

    return (
        <section className="panel-catalogo">

            <h2>Videojuegos</h2>

            {/* Requisito 2: listado con ID y nombre. */}
            <div className="tabla-contenedor">

                <table className="tabla-videojuegos">

                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Nombre</th>
                            <th scope="col">Categoría</th>
                        </tr>
                    </thead>

                    <tbody>

                        {videojuegos.map((videojuego) => (

                            <tr
                                key={videojuego.id}
                                className={
                                    seleccionadoId === videojuego.id
                                        ? 'fila-seleccionada'
                                        : ''
                                }
                            >
                                <td>{videojuego.id}</td>

                                <td>
                                    <button
                                        type="button"
                                        className="boton-videojuego"
                                        aria-pressed={
                                            seleccionadoId === videojuego.id
                                        }
                                        onClick={() =>
                                            onSeleccionar(videojuego.id)
                                        }
                                    >
                                        {videojuego.nombre}

                                        {seleccionadoId === videojuego.id && (
                                            <FiCheck aria-hidden="true" />
                                        )}
                                    </button>
                                </td>

                                <td>{videojuego.categoria}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {videojuegos.length === 0 && (
                <p>No hay videojuegos que coincidan.</p>
            )}

        </section>
    );
};

export default ListaVideojuegos;