
import { useEffect, useState } from 'react';
import type { FC } from 'react';

import type { Instante } from '../types/Instante';
import ListaInstantes from './ListaInstantes';

const Reloj: FC = () => {
    
    const [hora, setHora] = useState<Date>(() => new Date());

    const [instantes, setInstantes] = useState<Instante[]>(() => {
        try {
            const datos = localStorage.getItem('reloj-instantes');

            return datos ? JSON.parse(datos) : [];
        } catch {
            return [];
        }
    });


    useEffect(() => {
        const intervalo = window.setInterval(() => {
            setHora(new Date());
        }, 1000);

        return () => {
            window.clearInterval(intervalo);
        };
    }, []);

    useEffect(() => {
        localStorage.setItem(
            'reloj-instantes',
            JSON.stringify(instantes)
        );
    }, [instantes]);

    const guardarInstante = () => {
        const nuevoInstante: Instante = {
            id: crypto.randomUUID(),
            hora: new Date().toLocaleTimeString('es-ES')
        };

        setInstantes((anteriores) => [
            ...anteriores,
            nuevoInstante
        ]);
    };

    const eliminarInstante = (id: string) => {
        setInstantes((anteriores) =>
            anteriores.filter((instante) => instante.id !== id)
        );
    };

    return (
        <main className="reloj">
            <h1>Reloj interactivo</h1>

            <div className="hora-actual">
                {hora.toLocaleTimeString('es-ES')}
            </div>

            <button
                type="button"
                onClick={guardarInstante}
            >
                Guardar instante
            </button>

            <ListaInstantes
                instantes={instantes}
                onEliminar={eliminarInstante}
            />
        </main>
    );
};

export default Reloj;