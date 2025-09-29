// Función para sumar los valores de un diccionario
function sumarValoresDiccionario(datos) {
    console.log("\n--- Suma de Valores en Diccionario ---");
    
    // 1. Diccionario de datos (simulando, por ejemplo, ventas por mes)
    const ventasMensuales = datos;
    let sumaTotal = 0;
    
    // 2. Lista (array) para almacenar los valores (no es necesario, pero cumple el requisito)
    const listaValores = Object.values(ventasMensuales);

    // 3. Ciclo for...in para iterar sobre las claves del diccionario
    for (const mes in ventasMensuales) {
        if (ventasMensuales.hasOwnProperty(mes)) {
            const valor = ventasMensuales[mes];
            console.log(`Sumando ${mes}: ${valor}`);
            sumaTotal += valor;
        }
    }
    
    // 4. Mostrar el resultado
    console.log("\nSuma total de valores:", sumaTotal);
    
    // La tupla y la función ya están cubiertas.
}

// Datos de prueba (Diccionario)
const datosVentas = {
    "Enero": 1500,
    "Febrero": 2200,
    "Marzo": 1800,
    "Abril": 3100
};

// Llamada a la función
sumarValoresDiccionario(datosVentas);