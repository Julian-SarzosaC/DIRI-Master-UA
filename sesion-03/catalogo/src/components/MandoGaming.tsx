import type { FC } from 'react';

const MandoGaming: FC = () => {

    return (
        <svg
            className="mando-gaming"
            viewBox="0 0 240 220"
            aria-hidden="true"
        >

            {/* Elementos decorativos */}

            <circle
                cx="120"
                cy="110"
                r="85"
                fill="var(--color-superficie)"
            />

            <circle
                cx="193"
                cy="39"
                r="21"
                fill="var(--color-acento)"
            />

            <circle
                cx="40"
                cy="174"
                r="26"
                fill="var(--color-melocoton)"
            />

            {/* Cuerpo del mando */}

            <g transform="rotate(-12 120 110)">

                <path
                    d="M66 62 H174 Q193 62 200 92
                       L213 144 Q217 172 193 163
                       L155 134 H85 L47 163
                       Q23 172 27 144 L40 92
                       Q47 62 66 62Z"
                    fill="var(--color-primario-oscuro)"
                />

                <path
                    d="M66 62 H174 Q191 62 198 88
                       L204 115 Q190 130 164 124
                       H76 Q50 130 36 115 L42 88
                       Q49 62 66 62Z"
                    fill="var(--color-secundario)"
                />

                {/* Cruceta de dirección */}

                <rect
                    x="64"
                    y="78"
                    width="14"
                    height="44"
                    rx="4"
                    fill="var(--color-primario-oscuro)"
                />

                <rect
                    x="49"
                    y="93"
                    width="44"
                    height="14"
                    rx="4"
                    fill="var(--color-primario-oscuro)"
                />

                {/* Botones de acción */}

                <circle
                    cx="172"
                    cy="80"
                    r="8"
                    fill="var(--color-primario-oscuro)"
                />

                <circle
                    cx="189"
                    cy="97"
                    r="8"
                    fill="var(--color-primario)"
                />

                <circle
                    cx="155"
                    cy="97"
                    r="8"
                    fill="var(--color-acento)"
                />

                <circle
                    cx="172"
                    cy="114"
                    r="8"
                    fill="var(--color-melocoton)"
                />

                {/* Botones centrales */}

                <rect
                    x="105"
                    y="92"
                    width="12"
                    height="5"
                    rx="2.5"
                    fill="var(--color-primario-oscuro)"
                />

                <rect
                    x="123"
                    y="92"
                    width="12"
                    height="5"
                    rx="2.5"
                    fill="var(--color-primario-oscuro)"
                />

            </g>

            {/* Destellos decorativos */}

            <path
                d="M30 14 L34 27 L47 31 L34 35
                   L30 48 L26 35 L13 31 L26 27Z"
                fill="var(--color-primario-oscuro)"
            />

            <path
                d="M207 167 L211 179 L223 183
                   L211 187 L207 199 L203 187
                   L191 183 L203 179Z"
                fill="var(--color-primario-oscuro)"
            />

            <circle
                cx="70"
                cy="25"
                r="5"
                fill="var(--color-primario)"
            />

        </svg>
    );
};

export default MandoGaming;