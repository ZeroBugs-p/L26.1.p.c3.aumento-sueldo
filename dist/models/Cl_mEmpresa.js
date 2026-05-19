export default class Cl_mEmpresa {
    Trabajador = [];
    agregarTrabajador(Trabajador) {
        this.Trabajador.push(Trabajador);
    }
    cantidadTrabajador() {
        return this.Trabajador.length;
    }
    ultimoSueldo() {
        if (this.Trabajador.length === 0)
            return 0;
        return this.Trabajador[this.Trabajador.length - 1].nuevoSueldo();
    }
    cedulaSueldoSuperiorUltimo() {
        let mayorNuevoSueldo = 0;
        let cedula = "";
        this.Trabajador.forEach((trabajador) => {
            if (trabajador.nuevoSueldo() > mayorNuevoSueldo) {
                mayorNuevoSueldo = trabajador.nuevoSueldo();
                cedula = trabajador.cedula;
            }
        });
        return cedula;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map