export interface Videojuego {
    id: string;
    nombre: string;
    categoria: string;
    plataforma: string;
    precio: number;
    descripcion: string;
    imagen: string;
}

// Requisito 2: diccionario de items del modelo.
const videojuegos: Record<string, Videojuego> = {
    '001': {
        id: '001',
        nombre: 'Minecraft',
        categoria: 'Sandbox',
        plataforma: 'PC',
        precio: 29.99,
        descripcion: 'Juego de construcción y exploración.',
        imagen: 'minecraft.jpg'
    },
    '002': {
        id: '002',
        nombre: 'Hollow Knight',
        categoria: 'Aventura',
        plataforma: 'PC',
        precio: 14.99,
        descripcion: 'Juego de exploración y combate.',
        imagen: 'hollow-knight.jpg'
    },
    '003': {
        id: '003',
        nombre: 'Stardew Valley',
        categoria: 'Simulación',
        plataforma: 'PC',
        precio: 13.99,
        descripcion: 'Simulador de agricultura y vida rural.',
        imagen: 'stardew-valley.jpg'
    },
    '004': {
        id: '004',
        nombre: 'Forza Horizon 5',
        categoria: 'Carreras',
        plataforma: 'Xbox',
        precio: 59.99,
        descripcion: 'Juego de conducción en mundo abierto.',
        imagen: 'forza-horizon-5.jpg'
    },
    '005': {
        id: '005',
        nombre: 'God of War',
        categoria: 'Acción',
        plataforma: 'PlayStation',
        precio: 49.99,
        descripcion: 'Aventura de acción basada en la mitología.',
        imagen: 'god-of-war.jpg'
    }
};

export function obtenerVideojuegos(): Videojuego[] {
    return Object.values(videojuegos);
}

export function obtenerVideojuego(
    id: string
): Videojuego | undefined {
    return Object.hasOwn(videojuegos, id)
        ? videojuegos[id]
        : undefined;
}