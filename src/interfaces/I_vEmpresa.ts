import Cl_mTrabajador from "../models/Cl_mTrabajador";
export interface I_vEmpresa {
  // En lugar de exponer el botón HTML, exponemos una acción
  onNuevoTrabajador(callback: () => void): void;
  mostrarTrabajador({
    Trabajador,
    cantidadTrabajador,
    ultimoSueldo,
   cedulaSueldoSuperiorUltimo,
   
  }: {
    Trabajador: Cl_mTrabajador[];
    cantidadTrabajador: number;
    ultimoSueldo: number;
   cedulaSueldoSuperiorUltimo: string;
  
  }): void;
}
