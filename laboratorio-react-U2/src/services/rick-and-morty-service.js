const BASE_URL = 'https://rickandmortyapi.com/api/character';

export const obtenerPersonajes = async () => {
    try {
        // Obtenemos la página 1 y 2 simultáneamente para tener 40 personajes
        const [response1, response2] = await Promise.all([
            fetch(`${BASE_URL}?page=1`),
            fetch(`${BASE_URL}?page=2`)
        ]);
        
        const data1 = await response1.json();
        const data2 = await response2.json();
        
        // Unimos los resultados y retornamos los 40 personajes (10 más)
        const todosLosPersonajes = [...data1.results, ...data2.results];
        return todosLosPersonajes;
    } catch (error) {
        console.error("Error fetching characters:", error);
        return [];
    }
}
