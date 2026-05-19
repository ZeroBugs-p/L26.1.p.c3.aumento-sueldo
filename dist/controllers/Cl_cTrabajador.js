import Cl_mTrabajador from "../models/Cl_mTrabajador.js";
export default class Cl_cTrabajador {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        // El controlador se suscribe a los eventos de la interfaz
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    // Método para que la Curso llame a este controlador
    solicitarTrabajador(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mTrabajador({
            cedula: this.vista.cedula,
            sueldo: this.vista.sueldo,
            tipo: this.vista.tipo,
        }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cTrabajador.js.map