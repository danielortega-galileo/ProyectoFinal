const form = document.getElementById('Aplicacion');
const Civil = document.getElementsByName('Estado');
const INFO = document.getElementById('InfoC');
const Hijos = document.getElementsByName('Hijos');
const INFOH = document.getElementById('InfoH');

const PrecioB = 2600;

let EC = false;
let EH = false;

Civil.forEach(boton => {
    boton.addEventListener('change', (e) => {
        if (e.target.value == 'C') {
            INFO.innerHTML = '<p>Edad del Conyuge</p><input type="number" id="EdadC" min="0">';
            EC = true;
        } else {
            INFO.innerHTML = '';
            EC = false;
        }
    });
});

Hijos.forEach(boton => {
    boton.addEventListener('change', (e) => {
        if (e.target.value == 's') {
            INFOH.innerHTML = '<p>¿Cuantos Hijos tiene?</p><input type="number" min="1" id="NHijos">';
            EH = true;
        } else {
            INFOH.innerHTML = '';
            EH = false;
        }
    });
});

form.addEventListener('submit', e => {
    e.preventDefault();

    let adicion = 0;
    let EdadU = document.getElementById('EdadU');
    let edad = parseInt(EdadU.value);

    if (edad < 18) {
        swal('No puede aplicar , necesita ser mayor de edad');
        return;
    }

    if (edad >= 18 && edad <= 24) {
        adicion += PrecioB * 0.10;
    } else if (edad >= 25 && edad <= 49) {
        adicion += PrecioB * 0.20;
    } else if (edad >= 50) {
        adicion += PrecioB * 0.30;
    }

    if (EC) {
        let EdadC = document.getElementById('EdadC');
        let edadConyuge = parseInt(EdadC.value);

        if (edadConyuge >= 18 && edadConyuge <= 24) {
            adicion += PrecioB * 0.10;
        } else if (edadConyuge >= 25 && edadConyuge <= 49) {
            adicion += PrecioB * 0.20;
        } else if (edadConyuge >= 50) {
            adicion += PrecioB * 0.30;
        }
    }

    if (EH) {
        let CantidadH = document.getElementById('NHijos');
        adicion += PrecioB * 0.20 * parseInt(CantidadH.value);
    }

    swal(`El precio total del seguro es de ${PrecioB + adicion}`);
});