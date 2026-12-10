import type { FC } from 'react';
import { Link } from 'react-router-dom';

const Referencia: FC = () => {

    return (
        <section className="contenido-ayuda">

            <h2>Referencia</h2>

            <p>
                GameCatalog es una aplicación de consulta
                de videojuegos.
            </p>

            <h3>Información disponible</h3>

            <ul>
                <li>Identificador y nombre.</li>
                <li>Categoría y plataforma.</li>
                <li>Descripción del videojuego.</li>
                <li>Precio e imagen.</li>
            </ul>

            <h3>Acceso mediante identificador</h3>

            <p>
                Puedes consultar directamente un videojuego
                utilizando su identificador en la dirección.
            </p>

            <Link
                to="/items/002"
                className="boton-primario"
            >
                Consultar Hollow Knight
            </Link>

        </section>
    );
};

export default Referencia;