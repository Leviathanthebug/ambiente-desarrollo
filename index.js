const { Command } = require('commander');

// Configuración de constantes
const COSTO_BASE = 50.00;
const PESO_LIMITE = 5;
const COSTO_EXCESO_PESO = 20.00;
const DISTANCIA_LIMITE = 50;
const COSTO_KM_ADICIONAL = 10.00;
const DIAS_PROCESAMIENTO = 2;
const KM_POR_DIA = 100;

// Crear el programa CLI
const program = new Command();

program
    .name('calculadora-envios')
    .description('Calcula el costo de envío de paquetes')
    .version('1.0.0');

program
    .requiredOption('-p, --peso <numero>', 'Peso del paquete en libras', parseFloat)
    .requiredOption('-d, --distancia <numero>', 'Distancia en kilómetros', parseFloat)
    .action((options) => {
        const peso = options.peso;
        const distancia = options.distancia;
        
        if (peso <= 0 || distancia <= 0) {
            console.error('Error: Peso y distancia deben ser mayores a 0');
            return;
        }
  
        let recargoPeso = 0;
        if (peso > PESO_LIMITE) {
            recargoPeso = (peso - PESO_LIMITE) * COSTO_EXCESO_PESO;
        }
        
        let recargoDistancia = 0;
        if (distancia > DISTANCIA_LIMITE) {
            recargoDistancia = (distancia - DISTANCIA_LIMITE) * COSTO_KM_ADICIONAL;
        }
     
        const costoTotal = COSTO_BASE + recargoPeso + recargoDistancia;
    
        const hoy = new Date();
        const diasTransporte = Math.ceil(distancia / KM_POR_DIA);
        const fechaEntrega = new Date(hoy);
        fechaEntrega.setDate(hoy.getDate() + DIAS_PROCESAMIENTO + diasTransporte);
        
        const año = fechaEntrega.getFullYear();
        const mes = String(fechaEntrega.getMonth() + 1).padStart(2, '0');
        const dia = String(fechaEntrega.getDate()).padStart(2, '0');

        console.log(`Costo base: L${COSTO_BASE.toFixed(2)}`);
        console.log(`Recargo por peso: L${recargoPeso.toFixed(2)}`);
        console.log(`Costo total: L${costoTotal.toFixed(2)}`);
        console.log(`Fecha estimada de entrega: ${año}-${mes}-${dia}`);
    });
program.parse(process.argv);