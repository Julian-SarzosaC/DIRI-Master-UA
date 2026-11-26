import type { FC } from 'react';
import Header from './Header';
import Content from './Content';

const TaskLogging: FC = () => {
    return (
        <main className="notificationsFrame">
            <div className="panel">
                <Header />
                <Content />
            </div>
        </main>
    );
};

export default TaskLogging;
