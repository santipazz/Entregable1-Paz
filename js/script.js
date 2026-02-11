// El proyecto se trata sobre productos de la empresa Personal. En especifico hare referencia a productos de conectividad (internet) incorporando precios y nombres de los equipos a instalar

// declaro array
const equipos = ["modem de fibra Huawei", "cablemodem coaxil Sagemcom", "modem 4G Huawei", "modem satelital Starlink"]

// declaro variables
let resultado_fibra = 0
let resultado_coaxil = 0
let resultado_lte4g = 0
let resultado_satelital = 0

// funcion para fibra optica
function calcular_iva_fibra (precio_fibra, iva) {
    return resultado_fibra = precio_fibra + precio_fibra * iva
}
calcular_iva_fibra(50000, 0.21)

// funcion para cable coaxil
function calcular_iva_coaxil (precio_coaxil, iva) {
    return resultado_coaxil = precio_coaxil + precio_coaxil * iva
}
calcular_iva_coaxil(40000, 0.21)

// funcion para lte 4g
function calcular_iva_lte4g (precio_lte4g, iva) {
    return resultado_lte4g = precio_lte4g + precio_lte4g * iva
}
calcular_iva_lte4g(25000, 0.21)

// funcion para satelital
function calcular_iva_satelital (precio_satelital, iva) {
    return resultado_satelital = precio_satelital + precio_satelital * iva
}
calcular_iva_satelital(10000, 0.21)

let continuar = true
while(continuar) {
    let menu = parseInt(prompt("Ingrese 1 si desea conectividad por fibra optica, 2 si desea conectividad por cableado coaxil, 3 si desea conectividad a traves de señal 4G, 4 si desea conectividad satelital"))
    switch (menu) {
        case 1:
            console.log("La conectividad a internet por fibra óptica ronda el precio mensual de abono de unos $", + resultado_fibra, "con impuestos incluidos.\n Para este servicio se procederá con la instalación de un", equipos[0])
            break
        case 2:
            console.log("La conectividad a internet por cableado coaxil ronda el precio mensual de abono de unos $", + resultado_coaxil, "con impuestos incluidos.\n Para este servicio se procederá con la instalación de un", equipos[1])
            break
        case 3:
            console.log("La conectividad a internet por señal 4G ronda el precio mensual de abono de unos $", + resultado_lte4g, "con impuestos incluidos\n Para este servicio se procederá con la instalación de un", equipos[2])
            break
        case 4:
            console.log("La conectividad a internet satelital ronda el precio mensual de abono de unos $", + resultado_satelital, "con impuestos incluidos.\n Para este servicio se procederá con la instalación de un", equipos[3])
            break
        case 5:
        default:
            alert("Opción no válida. Favor de seleccionar una de las detalladas anteriormente")

    }
    let confirmacion = prompt("¿Desea realizar otra consulta? (Escriba si/no)").toLowerCase()
    if (confirmacion === "no") {
        continuar = false
        alert("Gracias por su consulta, tenga buen día!")
    }

}


