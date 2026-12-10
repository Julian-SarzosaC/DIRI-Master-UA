import {
    obtenerVideojuegos,
    obtenerVideojuego
} from '../models/VideojuegoModel';

import type { Videojuego } from '../models/VideojuegoModel';

export class CatalogoViewModel {

    private videojuegos: Videojuego[] = [];

    private videojuegoSeleccionado: Videojuego | undefined;

    private filtro: string = '';

    private mensajeError: string = '';

    private subscribers: Array<() => void> = [];

    constructor() {
        this.videojuegos = obtenerVideojuegos();
    }

    public getVideojuegos(): Videojuego[] {
        return this.videojuegos;
    }

    public getTotalVideojuegos(): number {
        return this.videojuegos.length;
    }

public getTotalCategorias(): number {

    const categorias = this.videojuegos.map(
        (videojuego) => videojuego.categoria
    );

        return new Set(categorias).size;
    }

    public getTotalPlataformas(): number {

        const plataformas = this.videojuegos.map(
        (videojuego) => videojuego.plataforma
    );

        return new Set(plataformas).size;
    }

    public getVideojuegoSeleccionado(): Videojuego | undefined {
        return this.videojuegoSeleccionado;
    }

    public getFiltro(): string {
        return this.filtro;
    }

    public getMensajeError(): string {
        return this.mensajeError;
    }

    // Selección de un item para mostrar todos sus campos.
    public seleccionarVideojuego(id: string): void {
        this.videojuegoSeleccionado = obtenerVideojuego(id);
        this.notifyChange();
    }

    // Búsqueda y selección automática del item encontrado.
    public buscarVideojuego(consulta: string): void {
        const texto = consulta.trim().toLowerCase();

        const resultado = texto
            ? obtenerVideojuego(texto) ??
                this.videojuegos.find(
                    (videojuego) =>
                        videojuego.nombre.toLowerCase().includes(texto)
                )
            : undefined;

        if (resultado) {
            this.videojuegoSeleccionado = resultado;
            this.filtro = '';
            this.mensajeError = '';
        } else {
            this.mensajeError = texto
                ? 'No se encontró ningún videojuego.'
                : 'Introduce un ID o nombre para buscar.';
        }

        this.notifyChange();
    }

    // Requisito opcional: filtrado por contenido.
    public filtrarVideojuegos(texto: string): void {
        this.filtro = texto;
        this.notifyChange();
    }

    public getVideojuegosFiltrados(): Videojuego[] {
        const texto = this.filtro.trim().toLowerCase();

        return this.videojuegos.filter((videojuego) =>
            Object.values(videojuego).some((valor) =>
                String(valor).toLowerCase().includes(texto)
            )
        );
    }

    public cerrarMensajeError(): void {
        this.mensajeError = '';
        this.notifyChange();
    }

    // Suscripción a los cambios del ViewModel.
    public subscribe(callback: () => void): () => void {
        this.subscribers.push(callback);

        return () => {
            this.subscribers = this.subscribers.filter(
                (sub) => sub !== callback
            );
        };
    }

    private notifyChange(): void {
        this.subscribers.forEach((callback) => callback());
    }
}