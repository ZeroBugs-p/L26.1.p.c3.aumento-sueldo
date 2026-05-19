import { I_vEmpresa } from "../interfaces/I_vEmpresa";
import Cl_mTrabajador from "../models/Cl_mTrabajador";

const html = String.raw;

export default class Cl_cEmpresa implements I_vEmpresa
{
  lblultimoSueldo: HTMLLabelElement;
  lblcedulaSueldoSuperiorUltimo: HTMLLabelElement;
  lblCantidadTrabajador: HTMLLabelElement;
  btNuevoTrabajador: HTMLButtonElement;
  tbTrabajador: HTMLTableElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoTrabajador = document.getElementById("body_btNuevoTrabajador",) as HTMLButtonElement;
    this.lblultimoSueldo = document.getElementById("body_lblultimoSueldo",) as HTMLLabelElement;
    this.lblcedulaSueldoSuperiorUltimo = document.getElementById("body_lblcedulaSueldoSuperiorUltimo",) as HTMLLabelElement;
    this.lblCantidadTrabajador = document.getElementById("body_lblCantidadTrabajador",) as HTMLLabelElement;
    this.tbTrabajador = document.getElementById("body_Trabajador",) as HTMLTableElement;
  }
  onNuevoTrabajador(callback: () => void): void {
    this.btNuevoTrabajador.onclick = callback;
  }

  mostrarTrabajador({
    Trabajador,
    ultimoSueldo,
    cedulaSueldoSuperiorUltimo,
    cantidadTrabajador,
  }: {
    Trabajador: Cl_mTrabajador[];
    ultimoSueldo: number;
    cedulaSueldoSuperiorUltimo: string;
    cantidadTrabajador: number;
  }): void {
    this.tbTrabajador.innerHTML = "";
    
    Trabajador.forEach((Trabajador) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
        <td> El Trabajador ${Trabajador.cedula} tiene un sueldo de ${Trabajador.nuevoSueldo()}</td>`;
      this.tbTrabajador.appendChild(tr);});
      this.lblultimoSueldo.innerHTML = ultimoSueldo.toString();
      this.lblcedulaSueldoSuperiorUltimo.innerHTML = cedulaSueldoSuperiorUltimo.toString();
      this.lblCantidadTrabajador.innerHTML = cantidadTrabajador.toString();
    }
  

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}