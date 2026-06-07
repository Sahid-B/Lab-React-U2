import PropTypes from 'prop-types';
import styles from './materia-item.module.css';

export const MateriaItem = ({ icono, nombre, descripcion }) => {
    return (
        <div className={styles.materiaItem}>
            <div className={styles.icono}>{icono}</div>
            <div className={styles.contenido}>
                <h4 className={styles.nombre}>{nombre}</h4>
                <p className={styles.descripcion}>{descripcion}</p>
            </div>
        </div>
    );
};

MateriaItem.propTypes = {
    icono: PropTypes.node.isRequired,
    nombre: PropTypes.string.isRequired,
    descripcion: PropTypes.string.isRequired
};
