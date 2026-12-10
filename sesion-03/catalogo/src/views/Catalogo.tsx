import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

import Buscador from '../components/Buscador';
import ListaVideojuegos from '../components/ListaVideojuegos';
import DetalleVideojuego from '../components/DetalleVideojuego';
import Modal from '../components/Modal';

import { CatalogoViewModel } from '../viewmodels/CatalogoViewModel';
import { useCatalogo } from '../hooks/useCatalogo';

const Catalogo: FC = () => {

    const { id } = useParams<{ id: string }>();

    const navigate = useNavigate();

    const [viewModel] = useState(
        () => new CatalogoViewModel()
    );

    const {
        videojuegos,
        videojuegoSeleccionado,
        filtro,
        mensajeError,
        seleccionarVideojuego,
        buscarVideojuego,
        filtrarVideojuegos,
        cerrarMensajeError
    } = useCatalogo(viewModel);

    /* Requisito 2b: parámetro opcional de la ruta. */
    useEffect(() => {

        viewModel.filtrarVideojuegos('');
        viewModel.seleccionarVideojuego(id ?? '');
        viewModel.cerrarMensajeError();

    }, [id, viewModel]);

    const gestionarBusqueda = (consulta: string): void => {

        buscarVideojuego(consulta);

        const resultado = viewModel.getVideojuegoSeleccionado();

        if (id && resultado && !viewModel.getMensajeError()) {

            navigate(`/items/${resultado.id}`);

        }

    };

    const videojuegosVisibles = id
        ? videojuegos.filter(
            (videojuego) => videojuego.id === id
        )
        : videojuegos;

    return (
        <section className="pagina-catalogo">

            <div className="encabezado-pagina">

                <h1>Catálogo de videojuegos</h1>

                <p>Encuentra tu próxima aventura.</p>

            </div>

            {id && (
                <Link
                    to="/items"
                    className="boton-primario"
                >
                    Ver todos los videojuegos
                </Link>
            )}

            <Buscador
                filtro={filtro}
                onBuscar={gestionarBusqueda}
                onFiltrar={filtrarVideojuegos}
            />

            <div className="catalogo-contenido">

                <ListaVideojuegos
                    videojuegos={videojuegosVisibles}
                    seleccionadoId={videojuegoSeleccionado?.id}
                    onSeleccionar={seleccionarVideojuego}
                />

                <DetalleVideojuego
                    videojuego={videojuegoSeleccionado}
                />

            </div>

            {/* Requisito 7b: diálogo modal. */}
            <Modal
                mensaje={mensajeError}
                onCerrar={cerrarMensajeError}
            />

        </section>
    );
};

export default Catalogo;