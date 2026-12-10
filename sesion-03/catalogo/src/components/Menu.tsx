import type { FC } from 'react';
import { NavLink } from 'react-router-dom';

import { FiHome, FiHelpCircle, FiStar } from 'react-icons/fi';
import { IoGameControllerOutline } from 'react-icons/io5';

const Menu: FC = () => {

    return (
        <header className="cabecera">

            <div className="identidad">

                <div className="marca">

                    <div className="marca-icono">
                        <IoGameControllerOutline
                            size={28}
                            aria-hidden="true"
                        />
                    </div>

                    <div className="marca-texto">
                        <span className="marca-nombre">
                            GameCatalog
                        </span>

                        <span className="marca-eslogan">
                            Explora. Descubre. Juega.
                        </span>
                    </div>

                </div>

                <FiStar
                    className="marca-decoracion"
                    size={24}
                    aria-hidden="true"
                />

            </div>

            {/* Menú permanente con identificación de la ruta activa. */}
            <nav className="menu" aria-label="Navegación principal">

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? 'enlace activo' : 'enlace'
                    }
                >
                    <FiHome size={18} aria-hidden="true" />
                    Inicio
                </NavLink>

                <NavLink
                    to="/items"
                    className={({ isActive }) =>
                        isActive ? 'enlace activo' : 'enlace'
                    }
                >
                    <IoGameControllerOutline
                        size={18}
                        aria-hidden="true"
                    />
                    Catálogo
                </NavLink>

                <NavLink
                    to="/ayuda"
                    className={({ isActive }) =>
                        isActive ? 'enlace activo' : 'enlace'
                    }
                >
                    <FiHelpCircle size={18} aria-hidden="true" />
                    Ayuda
                </NavLink>

            </nav>

        </header>
    );
};

export default Menu;