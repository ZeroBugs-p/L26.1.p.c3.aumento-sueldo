import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_mTrabajador from "../models/Cl_mTrabajador.js"; // Importante importar el modelo del Trabajador
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa;
    cTrabajador;
    constructor(vistaEmpresa, controladorTrabajador) {
        this.vEmpresa = vistaEmpresa;
        this.cTrabajador = controladorTrabajador;
        this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "200", sueldo: 200, tipo: 2 }));
        this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "503", sueldo: 500, tipo: 1 }));
        this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "300", sueldo: 400, tipo: 2 }));
        this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "200", sueldo: 600, tipo: 1 }));
        this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "128", sueldo: 800, tipo: 1 }));
        this.actualizarVista();
        this.vEmpresa.onNuevoTrabajador(() => this.procesar1Trabajador());
    }
    actualizarVista() {
        this.vEmpresa.mostrarTrabajador({
            Trabajador: this.mEmpresa.Trabajador,
            cantidadTrabajador: this.mEmpresa.cantidadTrabajador(),
            ultimoSueldo: this.mEmpresa.ultimoSueldo(),
            cedulaSueldoSuperiorUltimo: this.mEmpresa.cedulaSueldoSuperiorUltimo(),
        });
    }
    procesar1Trabajador() {
        this.cTrabajador.solicitarTrabajador((Trabajador) => {
            if (Trabajador !== null) {
                this.mEmpresa.agregarTrabajador(Trabajador);
                this.actualizarVista();
            }
        });
    }
}
//# sourceMappingURL=Cl_cEmpresa.js.map