import { I_vTrabajador } from "../interfaces/I_vTrabajador.js";

export default class Cl_vTrabajador implements I_vTrabajador {
  inCedula: HTMLInputElement;
  inSueldo: HTMLInputElement;
  inTipo: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  constructor() {                   
    this.vista = document.getElementById("Trabajador") as HTMLElement;
    this.inCedula = document.getElementById(
      "Trabajador_inCedula",
    ) as HTMLInputElement;
    this.inSueldo = document.getElementById(
      "Trabajador_inSueldo",
    ) as HTMLInputElement;
    this.inTipo = document.getElementById(
      "Trabajador_inTipo",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "Trabajador_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "Trabajador_btAceptar",
    ) as HTMLButtonElement;
  }
  get cedula(): string {
    return this.inCedula.value.trim();
  }
  get sueldo(): number {
    return parseInt(this.inSueldo.value.trim());
  }
  get tipo(): number {
    return parseInt(this.inTipo.value.trim());
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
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
