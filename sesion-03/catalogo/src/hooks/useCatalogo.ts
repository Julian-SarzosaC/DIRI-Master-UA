import { useState, useEffect } from 'react';

import type { CatalogoViewModel } from '../viewmodels/CatalogoViewModel';

export function useCatalogo(viewModel: CatalogoViewModel) {

    const [videojuegos, setVideojuegos] = useState(
        viewModel.getVideojuegosFiltrados()
    );

    const [videojuegoSeleccionado, setVideojuegoSeleccionado] = useState(
        viewModel.getVideojuegoSeleccionado()
    );

    const [filtro, setFiltro] = useState(
        viewModel.getFiltro()
    );

    const [mensajeError, setMensajeError] = useState(
        viewModel.getMensajeError()
    );

    useEffect(() => {

        const unsubscribe = viewModel.subscribe(() => {
            setVideojuegos(viewModel.getVideojuegosFiltrados());
            setVideojuegoSeleccionado(viewModel.getVideojuegoSeleccionado());
            setFiltro(viewModel.getFiltro());
            setMensajeError(viewModel.getMensajeError());
        });

        return () => unsubscribe();

    }, [viewModel]);

    return {
        videojuegos,
        videojuegoSeleccionado,
        filtro,
        mensajeError,

        totalVideojuegos: viewModel.getTotalVideojuegos(),
        totalCategorias: viewModel.getTotalCategorias(),
        totalPlataformas: viewModel.getTotalPlataformas(),

        seleccionarVideojuego: (id: string) =>
        viewModel.seleccionarVideojuego(id),

        buscarVideojuego: (consulta: string) =>
        viewModel.buscarVideojuego(consulta),

        filtrarVideojuegos: (texto: string) =>
        viewModel.filtrarVideojuegos(texto),

        cerrarMensajeError: () =>
        viewModel.cerrarMensajeError()
    };
}