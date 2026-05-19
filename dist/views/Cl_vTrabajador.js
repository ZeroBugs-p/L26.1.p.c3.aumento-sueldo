export default class Cl_vTrabajador {
    inCedula;
    inSueldo;
    inTipo;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("Trabajador");
        this.inCedula = document.getElementById("Trabajador_inCedula");
        this.inSueldo = document.getElementById("Trabajador_inSueldo");
        this.inTipo = document.getElementById("Trabajador_inTipo");
        this.btCancelar = document.getElementById("Trabajador_btCancelar");
        this.btAceptar = document.getElementById("Trabajador_btAceptar");
    }
    get cedula() {
        return this.inCedula.value.trim();
    }
    get sueldo() {
        return parseInt(this.inSueldo.value.trim());
    }
    get tipo() {
        return parseInt(this.inTipo.value.trim());
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vTrabajador.js.map