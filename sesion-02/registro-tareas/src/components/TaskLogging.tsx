import type { FC } from 'react';
import Header from './Header';
import Content from './Content';

const TaskLogging: FC = () => {
    return (
        <main className="notificationsFrame">
            
            <section className="panel">
                <Header title={"Registro de Tareas"} />
                <Content />
            </section>

            <section className="panel">
                <Header title="Perfil" />
            </section>

            <section className="panel">
                <Header title="Preferencias" />
            </section>

            <section className="panel">
                <Header title="Chat" />
            </section>
        </main>
    );
};

export default TaskLogging;
