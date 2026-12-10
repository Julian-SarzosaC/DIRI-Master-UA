import type { FC, ReactNode } from 'react';

interface TarjetaEstadisticaProps {
    titulo: string;
    valor: number;
    icono: ReactNode;
    variante: 'lavanda' | 'azul' | 'melocoton';
}

const TarjetaEstadistica: FC<TarjetaEstadisticaProps> = ({
    titulo,
    valor,
    icono,
    variante
}) => {

    return (
        <article className={`tarjeta-estadistica ${variante}`}>

            <div className="estadistica-icono" aria-hidden="true">
                {icono}
            </div>

            <span className="estadistica-valor">
                {valor}
            </span>

            <span className="estadistica-titulo">
                {titulo}
            </span>

        </article>
    );
};

export default TarjetaEstadistica;