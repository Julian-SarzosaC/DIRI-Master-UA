
import type { FC } from 'react';

import type { Instante } from '../types/Instante';

interface ListaInstantesProps {
    instantes: Instante[];
    onEliminar: (id: string) => void;
}

const ListaInstantes: FC<ListaInstantesProps> = ({
    instantes,
    onEliminar
}) => {
    return (
        <section className="instantes">
            <h2>Instantes guardados</h2>
            {instantes.length === 0 ? (
                <p className="lista-vacia">
                    No hay instantes guardados.
                </p>
            ) : (
                <ul className="lista-instantes">
                    {instantes.map((instante) => (
                        <li key={instante.id}>
                            <span>{instante.hora}</span>
                            <button
                                type="button"
                                onClick={() => onEliminar(instante.id)}
                                >
                                Eliminar
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};

export default ListaInstantes;