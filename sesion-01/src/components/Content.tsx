import type { FC } from 'react';

const Content: FC = () => {
    return (
        <div className="content">
          <div className="line"></div>
          <div className="item">
            <div className="avatar">
              <img
                alt="Francisca"
                src={`${import.meta.env.BASE_URL}images/francisca.jpg`}
              />
            </div>
            <span className="time">Hace una hora</span>
            <p>Fui a comer con amigos</p>
          </div>
          <div className="item">
            <div className="avatar">
              <img
                alt="Paco"
                src={`${import.meta.env.BASE_URL}images/paco.jpg`}
              />
            </div>
            <span className="time">10:00 am</span>
            <p>Leí un artículo sobre tecnología</p>
          </div>
          <div className="item">
            <div className="avatar">
              <img
                alt="Quica"
                src={`${import.meta.env.BASE_URL}images/quica.jpg`}
              />
            </div>
            <span className="time">10:00 am</span>
            <p>Escribí notas sobre un proyecto importante</p>
          </div>
          <div className="item">
            <div className="avatar">
              <img
                alt="Curro"
                src={`${import.meta.env.BASE_URL}images/curro.jpg`}
              />
            </div>
            <span className="time">2:21 pm</span>
            <p>Preparé la presentación para la reunión de mañana</p>
          </div>
        </div>
    );
};

export default Content;
