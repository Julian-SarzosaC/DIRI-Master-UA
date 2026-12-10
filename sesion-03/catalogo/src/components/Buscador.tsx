import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';

interface BuscadorProps {
    filtro: string;
    onBuscar: (consulta: string) => void;
    onFiltrar: (texto: string) => void;
}

const Buscador: FC<BuscadorProps> = ({
    filtro,
    onBuscar,
    onFiltrar
}) => {

    const [consulta, setConsulta] = useState('');

    const buscar = (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();
        onBuscar(consulta);
    };

    return (
        <div className="buscador">

            {/* Requisito 7: búsqueda de items. */}
            <form
                className="formulario-busqueda"
                onSubmit={buscar}
            >
                <div className="campo-busqueda">
                    <FiSearch aria-hidden="true" />

                    <input
                        type="search"
                        aria-label="Buscar videojuego"
                        placeholder="Buscar por ID o nombre"
                        value={consulta}
                        onChange={(evento) =>
                            setConsulta(evento.target.value)
                        }
                    />
                </div>

                <button
                    type="submit"
                    className="boton-primario"
                >
                    Buscar
                </button>

            </form>

            {/* Requisito opcional: filtro por contenido. */}
            <div className="campo-busqueda">
                <FiFilter aria-hidden="true" />

                <input
                    type="search"
                    aria-label="Filtrar videojuegos"
                    placeholder="Filtrar por contenido..."
                    value={filtro}
                    onChange={(evento) =>
                        onFiltrar(evento.target.value)
                    }
                />
            </div>

        </div>
    );
};

export default Buscador;