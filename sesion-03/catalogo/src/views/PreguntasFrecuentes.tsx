import type { FC } from 'react';

const PreguntasFrecuentes: FC = () => {

    return (
        <section className="contenido-ayuda">

            <h2>Preguntas más frecuentes</h2>

            <details>
                <summary>¿Cómo busco un videojuego?</summary>
                <p>
                    Introduce su ID o nombre en el buscador
                    y pulsa Buscar.
                </p>
            </details>

            <details>
                <summary>¿Cómo filtro los videojuegos?</summary>
                <p>
                    Escribe un nombre, categoría, plataforma
                    u otra característica en el campo de filtrado.
                </p>
            </details>

            <details>
                <summary>¿Cómo consulto sus características?</summary>
                <p>
                    Selecciona un videojuego del listado para
                    visualizar todos sus datos.
                </p>
            </details>

            <details>
                <summary>¿Qué sucede si no encuentro un juego?</summary>
                <p>
                    La aplicación mostrará un diálogo indicando
                    que no se ha encontrado.
                </p>
            </details>

        </section>
    );
};

export default PreguntasFrecuentes;