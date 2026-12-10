import type { FC } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FiHelpCircle, FiBookOpen } from 'react-icons/fi';

const Ayuda: FC = () => {

    return (
        <section className="pagina-ayuda">

            <div className="encabezado-pagina">
                <h1>Centro de ayuda</h1>
                <p>
                    Conoce cómo utilizar GameCatalog.
                </p>
            </div>

            {/* Requisito 4: navegación mediante rutas anidadas. */}
            <nav
                className="menu-ayuda"
                aria-label="Navegación de ayuda"
            >
                <NavLink
                    to="preguntas-frecuentes"
                    className={({ isActive }) =>
                        isActive
                            ? 'enlace-ayuda activo'
                            : 'enlace-ayuda'
                    }
                >
                    <FiHelpCircle size={20} aria-hidden="true" />
                    Preguntas más frecuentes
                </NavLink>

                <NavLink
                    to="referencia"
                    className={({ isActive }) =>
                        isActive
                            ? 'enlace-ayuda activo'
                            : 'enlace-ayuda'
                    }
                >
                    <FiBookOpen size={20} aria-hidden="true" />
                    Referencia
                </NavLink>

            </nav>

            <div className="panel-catalogo">
                <Outlet />
            </div>

        </section>
    );
};

export default Ayuda;