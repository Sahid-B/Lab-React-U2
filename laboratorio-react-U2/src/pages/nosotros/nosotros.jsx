import { MateriaItem } from "../../components";
import styles from "./nosotros.module.css";
import { FaPlaystation, FaGamepad, FaHeadset, FaStore, FaStar, FaVrCardboard } from "react-icons/fa";

export const NosotrosPage = () => {
    return (
        <div className={styles.nosotrosContainer}>
            <h1 className={styles.titulo}>Sobre Nuestro Ecosistema</h1>
            <p className={styles.descripcion}>
                Descubre todo lo que nuestra comunidad y servicios tienen para ofrecerte en tu viaje gamer.
            </p>

            <div className={styles.materiasList}>
                <MateriaItem 
                    icono={<FaPlaystation color="#003791" />} 
                    nombre="PlayStation Plus" 
                    descripcion="Únete a la comunidad global, juega online y recibe juegos gratis cada mes."
                />
                <MateriaItem 
                    icono={<FaGamepad color="#333" />} 
                    nombre="PlayStation Studios" 
                    descripcion="Desarrolladores de las historias más épicas e inolvidables."
                />
                <MateriaItem 
                    icono={<FaHeadset color="#e83e8c" />} 
                    nombre="Soporte y Comunidad" 
                    descripcion="Un espacio donde puedes obtener ayuda, compartir logros y conocer amigos."
                />
                <MateriaItem 
                    icono={<FaStore color="#0070d1" />} 
                    nombre="PlayStation Store" 
                    descripcion="Compra los mejores juegos, complementos y mucho más de forma digital."
                />
                <MateriaItem 
                    icono={<FaStar color="#f3c300" />} 
                    nombre="PlayStation Stars" 
                    descripcion="Únete a nuestro programa de fidelidad y gana recompensas por jugar."
                />
                <MateriaItem 
                    icono={<FaVrCardboard color="#333" />} 
                    nombre="PlayStation VR2" 
                    descripcion="Sumérgete en mundos increíbles con la próxima generación de realidad virtual."
                />
            </div>
        </div>
    );
};