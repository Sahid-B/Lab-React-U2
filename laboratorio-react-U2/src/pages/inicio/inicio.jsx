import { ConceptoCard } from "../../components";
import styles from "./inicio.module.css";
import { Link } from "react-router-dom";

export const InicioPage = () => {
    return (
        <div className={styles.inicioContainer}>
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1 className={styles.heroTitle}>El mundo de PlayStation</h1>
                    <p className={styles.heroSubtitle}>
                        Descubre la última generación de consolas, juegos exclusivos e inmersión sin límites. Jugar no tiene límites.
                    </p>
                    <Link to="/nosotros" className={styles.heroButton}>Descubre Más</Link>
                </div>
            </section>

            <section className={styles.conceptosSection}>
                <h2 className={styles.sectionTitle}>Nuestros Pilares</h2>
                <div className={styles.conceptosGrid}>
                    <ConceptoCard
                        imagen="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80"
                        titulo="Consolas Next-Gen"
                        descripcion="Experimenta tiempos de carga ultrarrápidos y gráficos asombrosos en 4K."
                    />
                    <ConceptoCard
                        imagen="https://tse2.mm.bing.net/th/id/OIP.VVa7fqvBKge9fHAUMEX5JAHaE8?r=0&cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3"
                        titulo="DualSense"
                        descripcion="Siente el juego con retroalimentación háptica y gatillos adaptativos."
                    />
                    <ConceptoCard
                        imagen="https://gmedia.playstation.com/is/image/SIEPDC/PSVR2-thumbnail-01-en-22feb22?$facebook$"
                        titulo="Inmersión Total"
                        descripcion="Disfruta de realismo puro con tecnología VR y audio 3D envolvente."
                    />
                </div>
            </section>

            <section className={styles.conceptosSection}>
                <h2 className={styles.sectionTitle}>Juegos más Esperados</h2>
                <p className={styles.sectionSubtitle}>
                    Prepárate para las próximas obras maestras que llegarán a tu consola.
                </p>
                <div className={styles.conceptosGrid}>
                    <ConceptoCard
                        imagen="https://thfvnext.bing.com/th/id/OIP.D_nJooaJTeCpt3OHjq1w1wHaEK?w=311&h=180&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3"
                        titulo="Spider-Man 3"
                        descripcion="La ciudad de Nueva York te necesita de nuevo para una aventura sin precedentes."
                    />
                    <ConceptoCard
                        imagen="https://tse3.mm.bing.net/th/id/OIP.33gpPt3sRoPBXFW_hMc84AHaEK?r=0&cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3"
                        titulo="Death Stranding 2"
                        descripcion="El viaje de Sam Bridges continúa en un mundo aún más peligroso y extraño."
                    />
                    <ConceptoCard
                        imagen="https://tse4.mm.bing.net/th/id/OIF.N6iIddrcoUEkwDNORuTrvQ?r=0&cb=thfvnextfalcon2&rs=1&pid=ImgDetMain&o=7&rm=3"
                        titulo="Marvel's Wolverine"
                        descripcion="Desata la furia con un sistema de combate visceral y maduro."
                    />
                </div>
            </section>
        </div>
    );
};