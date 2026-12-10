import type { FC } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Menu from './components/Menu';

import Inicio from './views/Inicio';
import Catalogo from './views/Catalogo';
import Ayuda from './views/Ayuda';
import PreguntasFrecuentes from './views/PreguntasFrecuentes';
import Referencia from './views/Referencia';
import NoEncontradas from './views/NoEncontradas';

const App: FC = () => {

    return (
        <>
            <Menu />

            <main className="contenido-principal">

                <Routes>

                    <Route
                        path="/"
                        element={<Inicio />}
                    />

                    {/* Ruta con parámetro opcional. */}
                    <Route
                        path="/items/:id?"
                        element={<Catalogo />}
                    />

                    {/* Ruta padre con rutas anidadas. */}
                    <Route
                        path="/ayuda"
                        element={<Ayuda />}
                    >

                        <Route
                            index
                            element={
                                <Navigate
                                    to="preguntas-frecuentes"
                                    replace
                                />
                            }
                        />

                        <Route
                            path="preguntas-frecuentes"
                            element={<PreguntasFrecuentes />}
                        />

                        <Route
                            path="referencia"
                            element={<Referencia />}
                        />

                    </Route>

                    {/* Ruta no encontrada. */}
                    <Route
                        path="*"
                        element={<NoEncontradas />}
                    />

                </Routes>

            </main>

            <footer className="pie-pagina">
                GameCatalog · Julián Sarzosa · 2026
            </footer>

        </>
    );
};

export default App;