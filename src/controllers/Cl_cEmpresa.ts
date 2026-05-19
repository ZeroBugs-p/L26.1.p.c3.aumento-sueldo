/*2. AUMENTA SUELDO
En una empresa se asignará un aumento del 20% a todo el personal obrero y un 10% al personal administrativo. 
Se conoce de cada empleado su cédula, sueldo actual y el tipo de empleado (1-Obrero, 2-Administrativo). 
Al procesar todos los empleados, la empresa desea saber: a) el nuevo sueldo de cada empleado,
 por la empresa: b) el monto total que deberá pagar sólo por concepto de incremento de sueldo a todo el personal
  y c) el porcentaje de personal obrero.
  Aclarando que la cédula 555 es de un administrativo con sueldo actual de 200, 
  el 888 es obrero con sueldo actual de 500, el 777 administrativo con 400, 
  el 666 es obrero con sueldo actual de 600, y el 444 es obrero con 800*/

import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";
import Cl_cTrabajador from "./Cl_cTrabajador.js";
import Cl_mTrabajador from "../models/Cl_mTrabajador.js"; // Importante importar el modelo del Trabajador

export default class Cl_cEmpresa {
  private mEmpresa: Cl_mEmpresa = new Cl_mEmpresa();
  private vEmpresa: I_vEmpresa;
  private cTrabajador: Cl_cTrabajador;

  constructor(vistaEmpresa: I_vEmpresa, controladorTrabajador: Cl_cTrabajador) {
    this.vEmpresa = vistaEmpresa;
    this.cTrabajador = controladorTrabajador;

    this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "555", sueldo: 200, tipo: 2 }));
    this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "888", sueldo: 500, tipo: 1 }));
    this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "777", sueldo: 400, tipo: 2 }));
    this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "666", sueldo: 600, tipo: 1 }));
    this.mEmpresa.agregarTrabajador(new Cl_mTrabajador({ cedula: "444", sueldo: 800, tipo: 1 }));

    this.actualizarVista();

    this.vEmpresa.onNuevoTrabajador(() => this.procesar1Trabajador());
  }

  private actualizarVista() {
    this.vEmpresa.mostrarTrabajador({
      Trabajador: this.mEmpresa.Trabajador,
      cantidadTrabajador: this.mEmpresa.cantidadTrabajador(),
      ultimoSueldo: this.mEmpresa.ultimoSueldo(),
      cedulaSueldoSuperiorUltimo: this.mEmpresa.cedulaSueldoSuperiorUltimo(),
    });
  }

  private procesar1Trabajador() {
    this.cTrabajador.solicitarTrabajador((Trabajador) => {
      if (Trabajador !== null) {
        this.mEmpresa.agregarTrabajador(Trabajador);
        this.actualizarVista();
      }
    });
  }
}