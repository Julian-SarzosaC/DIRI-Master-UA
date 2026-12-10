import { useState } from 'react';
import type { FC } from 'react';

import { Link } from 'react-router-dom';
import { FiArrowRight, FiLayers, FiMonitor } from 'react-icons/fi';
import { IoGameControllerOutline } from 'react-icons/io5';

import MandoGaming from '../components/MandoGaming';
import TarjetaEstadistica from '../components/TarjetaEstadistica';

import { CatalogoViewModel } from '../viewmodels/CatalogoViewModel';
import { useCatalogo } from '../hooks/useCatalogo';

const Inicio: FC = () => {
    const [viewModel] = useState(
        () => new CatalogoViewModel()
    );

    const {
        totalVideojuegos,
        totalCategorias,
        totalPlataformas
    } = useCatalogo(viewModel);

    return (
        <section className="pagina-inicio">

            <div className="banner">

                <div className="banner-contenido">

                    <span className="banner-etiqueta">
                        Tu universo gaming
                    </span>

                    <h1>
                        Tu próxima aventura comienza aquí.
                    </h1>

                    <p>
                        Descubre nuevos mundos, historias y experiencias.
                    </p>

                    <Link
                        to="/items"
                        className="boton-primario"
                    >
                        Explorar catálogo

                        <FiArrowRight
                            size={18}
                            aria-hidden="true"
                        />
                    </Link>

                </div>

                <MandoGaming />

            </div>

            <div className="estadisticas">

                <TarjetaEstadistica
                    titulo="Videojuegos"
                    valor={totalVideojuegos}
                    icono={<IoGameControllerOutline size={28} />}
                    variante="lavanda"
                />

                <TarjetaEstadistica
                    titulo="Categorías"
                    valor={totalCategorias}
                    icono={<FiLayers size={28} />}
                    variante="azul"
                />

                <TarjetaEstadistica
                    titulo="Plataformas"
                    valor={totalPlataformas}
                    icono={<FiMonitor size={28} />}
                    variante="melocoton"
                />

            </div>

        </section>
    );
};

export default Inicio;