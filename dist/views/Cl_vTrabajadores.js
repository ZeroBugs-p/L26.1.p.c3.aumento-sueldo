export default class Cl_vTrabajadores {
    inCedula;
    inSueldo;
    inTipo;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("Trabajador");
        this.inCedula = document.getElementById("Trabajadores_inCedula");
        this.inSueldo = document.getElementById("Trabajadores_insueldo");
        this.inTipo = document.getElementById("Trabajadores_intipo");
        this.btCancelar = document.getElementById("Trabajadores_btCancelar");
        this.btAceptar = document.getElementById("Trabajadores_btAceptar");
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
//# sourceMappingURL=Cl_vTrabajadores.js.map