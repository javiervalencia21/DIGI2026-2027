let maquina = require("./maquina.json");
console.log(maquina.Nombre);
console.log(maquina.Estado);
console.log(maquina.Configuracion.ultima_actualizacion)
console.log(maquina.inventario[0].producto.precio);
console.log(maquina.inventario[1].stock_actual);
console.log(maquina.inventario[2].producto.categoria);
console.log(maquina.Configuracion.pago.efectivo.monedas[5]);
console.log(maquina.Configuracion.pago.efectivo.billetes[2]);
console.log(maquina.Configuracion.pago.efectivo.monedas.length)
console.log(maquina.inventario[2].stock_max);
console.log(maquina.inventario[1].producto.precio);
console.log(maquina.inventario[0].producto.codigo);