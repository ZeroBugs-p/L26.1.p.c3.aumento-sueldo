export default class Cl_mTrabajores {
    _cedula = "";
    _sueldo = 0;
    _tipo = 0;
    constructor({ cedula, sueldo, tipo, }) {
        this.cedula = cedula;
        this.sueldo = sueldo;
        this.tipo = tipo;
    }
    set cedula(value) {
        this._cedula = value;
    }
    get cedula() {
        return this._cedula;
    }
    set sueldo(value) {
        this._sueldo = +value;
    }
    get sueldo() {
        return this._sueldo;
    }
    set tipo(value) {
        this._tipo = +value;
    }
    get tipo() {
        return this._tipo;
    }
    aumento() {
        if (this.tipo === 1) {
            return this.sueldo * 0.20;
        }
        else {
            if (this.tipo === 2) {
                return this.sueldo * 0.10;
            }
            return 0;
        }
    }
    nuevoSueldo() {
        return this.sueldo + this.aumento();
    }
}
//# sourceMappingURL=Cl_mTrabajadores.js.map