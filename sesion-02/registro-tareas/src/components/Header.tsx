import type { FC } from 'react';


interface HeaderProps {
    title: string;
}

const Header: FC<HeaderProps> = ({ title }) => {
    return (
        <div className="header">
          <div className="menuIcon" aria-hidden="true">
            <div className="dashTop"></div>
            <div className="dashBottom"></div>
            <div className="circle"></div>
          </div>
          <h2> {title} </h2>
          <input
            type="text"
            className="searchInput"
            placeholder="Buscar ..."
               aria-label="Buscar tareas"
          />
          <div className="fa fa-search searchIcon" aria-hidden="true"></div>
        </div>
    );
};

export default Header;
