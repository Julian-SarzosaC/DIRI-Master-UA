import type { FC } from 'react';
import ActivityItem from './ActivityItem';

const Content: FC = () => {
    return (
        <div className="content">
            <div className="line"></div>

            <ActivityItem
                name="Francisca"
                imageName="francisca"
                time="Hace una hora"
                description="Fui a comer con amigos"
            />

            <ActivityItem
                name="Paco"
                imageName="paco"
                time="10:00 am"
                description="Leí un artículo sobre tecnología"
            />

            <ActivityItem
                name="Quica"
                imageName="quica"
                time="10:00 am"
                description="Escribí notas sobre un proyecto importante"
            />

            <ActivityItem
                name="Curro"
                imageName="curro"
                time="2:21 pm"
                description="Preparé la presentación para la reunión de mañana"
            />
        </div>
    );
};

export default Content;
