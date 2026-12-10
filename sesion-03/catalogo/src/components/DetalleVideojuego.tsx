import type { FC } from 'react';
import { IoGameControllerOutline } from 'react-icons/io5';

import type { Videojuego } from '../models/VideojuegoModel';

interface DetalleVideojuegoProps {
    videojuego: Videojuego | undefined;
}

const DetalleVideojuego: FC<DetalleVideojuegoProps> = ({
    videojuego
}) => {

    if (!videojuego) {

        return (
            <section className="panel-catalogo detalle-vacio">

                <IoGameControllerOutline
                    size={48}
                    aria-hidden="true"
                />

                <h2>Selecciona un videojuego</h2>

                <p>
                    Consulta sus características seleccionándolo
                    desde el listado.
                </p>

            </section>
        );
    }

    return (
        <section className="panel-catalogo">

            {/* Requisito 6: mostrar todos los campos. */}
            <h2>Videojuego seleccionado</h2>

            <img
                className="videojuego-imagen"
                src={`${import.meta.env.BASE_URL}images/${videojuego.imagen}`}
                alt={`Portada de ${videojuego.nombre}`}
            />

            <h3>{videojuego.nombre}</h3>

            <div className="etiquetas-videojuego">

                <span className="etiqueta-categoria">
                    {videojuego.categoria}
                </span>

                <span className="etiqueta-plataforma">
                    {videojuego.plataforma}
                </span>

            </div>

            <p>ID: {videojuego.id}</p>

            <p>{videojuego.descripcion}</p>

            <div className="precio-videojuego">

                <span>Precio</span>

                <strong>
                    {videojuego.precio.toLocaleString('es-ES', {
                        style: 'currency',
                        currency: 'EUR'
                    })}
                </strong>

            </div>

        </section>
    );
};

export default DetalleVideojuego;