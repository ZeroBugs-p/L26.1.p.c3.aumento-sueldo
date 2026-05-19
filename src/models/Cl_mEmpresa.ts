import Cl_mTrabajador from "./Cl_mTrabajador.js";

export default class Cl_mEmpresa {
  public Trabajador: Cl_mTrabajador[] = [];

  agregarTrabajador(Trabajador: Cl_mTrabajador) {
    this.Trabajador.push(Trabajador);
  }

  cantidadTrabajador(): number {
    return this.Trabajador.length;
  }
  ultimoSueldo(): number {
    if (this.Trabajador.length === 0) return 0;
    return this.Trabajador[this.Trabajador.length - 1].nuevoSueldo();
  }

  cedulaSueldoSuperiorUltimo(): string {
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