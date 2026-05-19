import { I_vTrabajador } from "../interfaces/I_vTrabajador.js";
import Cl_mTrabajador from "../models/Cl_mTrabajador.js";

export default class Cl_cTrabajador {
  private vista: I_vTrabajador;
  private callback!: (Trabajador: Cl_mTrabajador | null) => void;
  constructor(vista: I_vTrabajador) {
    this.vista = vista;
    // El controlador se suscribe a los eventos de la interfaz
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }
  // Método para que la Curso llame a este controlador
  solicitarTrabajador(callback: (Trabajador: Cl_mTrabajador | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }
  private btCancelarOnClick() {
    this.callback(null);
    this.vista.ocultar();
  }
  private btAceptarOnClick() {
    this.callback(
      new Cl_mTrabajador({
        cedula: this.vista.cedula,
        sueldo: this.vista.sueldo,
        tipo: this.vista.tipo,
      }),
    );
    this.vista.ocultar();
  }
}
