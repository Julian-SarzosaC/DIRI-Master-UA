import { useEffect, useRef } from 'react';
import type { FC } from 'react';
import { FiAlertCircle } from 'react-icons/fi';

interface ModalProps {
    mensaje: string;
    onCerrar: () => void;
}

const Modal: FC<ModalProps> = ({
    mensaje,
    onCerrar
}) => {

    const referencia = useRef<HTMLDialogElement>(null);

    useEffect(() => {

        const dialogo = referencia.current;

        if (mensaje && dialogo && !dialogo.open) {
            dialogo.showModal();
        }

        if (!mensaje && dialogo?.open) {
            dialogo.close();
        }

    }, [mensaje]);

    return (
        <dialog
            ref={referencia}
            className="modal"
            aria-labelledby="modal-titulo"
            onClose={onCerrar}
        >
            <FiAlertCircle
                size={36}
                aria-hidden="true"
            />

            <h2 id="modal-titulo">
                Aviso de búsqueda
            </h2>

            <p>{mensaje}</p>

            <button
                type="button"
                className="boton-primario"
                onClick={onCerrar}
            >
                Aceptar
            </button>

        </dialog>
    );
};

export default Modal;