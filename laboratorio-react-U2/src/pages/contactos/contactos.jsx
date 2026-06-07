import styles from "./contactos.module.css";

export const ContactosPage = () => {
    return (
        <div className={styles.contactosContainer}>
            <h1 className={styles.titulo}>Soporte Técnico</h1>
            <p className={styles.descripcion}>
                ¿Problemas con tu consola o cuenta? Llena el formulario y un especialista te asistirá.
            </p>

            <form className={styles.formulario}>
                <div className={styles.formGroup}>
                    <label htmlFor="nombre" className={styles.label}>PSN ID / Nombre:</label>
                    <input type="text" id="nombre" className={styles.input} placeholder="Tu ID Online" />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="correo" className={styles.label}>Correo de tu cuenta:</label>
                    <input type="email" id="correo" className={styles.input} placeholder="ejemplo@correo.com" />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="mensaje" className={styles.label}>Describe tu problema:</label>
                    <textarea id="mensaje" className={styles.textarea} rows="5" placeholder="El código de error es..."></textarea>
                </div>
                <button type="button" className={styles.button}>Enviar a Soporte</button>
            </form>
        </div>
    );
};
