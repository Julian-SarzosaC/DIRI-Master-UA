import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiHome } from 'react-icons/fi';

const NoEncontradas: FC = () => {

    return (
        <section className="pagina-no-encontrada">

            {/* Requisito 3: página de ruta no encontrada. */}

            <FiAlertTriangle
                size={64}
                aria-hidden="true"
            />

            <span className="codigo-error">404</span>

            <h1>Página no encontrada</h1>

            <p>
                La dirección que intentas visitar no existe.
            </p>

            <Link
                to="/"
                className="boton-primario"
            >
                <FiHome size={18} aria-hidden="true" />
                Volver al inicio
            </Link>

        </section>
    );
};

export default NoEncontradas;