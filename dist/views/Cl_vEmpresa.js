const html = String.raw;
export default class Cl_cEmpresa {
    lblultimoSueldo;
    lblcedulaSueldoSuperiorUltimo;
    lblCantidadTrabajador;
    btNuevoTrabajador;
    tbTrabajador;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoTrabajador = document.getElementById("body_btNuevoTrabajador");
        this.lblultimoSueldo = document.getElementById("body_lblultimoSueldo");
        this.lblcedulaSueldoSuperiorUltimo = document.getElementById("body_lblcedulaSueldoSuperiorUltimo");
        this.lblCantidadTrabajador = document.getElementById("body_lblCantidadTrabajador");
        this.tbTrabajador = document.getElementById("body_Trabajador");
    }
    onNuevoTrabajador(callback) {
        this.btNuevoTrabajador.onclick = callback;
    }
    mostrarTrabajador({ Trabajador, ultimoSueldo, cedulaSueldoSuperiorUltimo, cantidadTrabajador, }) {
        this.tbTrabajador.innerHTML = "";
        Trabajador.forEach((Trabajador) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
        <td> El Trabajador ${Trabajador.cedula} tiene un sueldo de ${Trabajador.nuevoSueldo()}</td>`;
            this.tbTrabajador.appendChild(tr);
        });
        this.lblultimoSueldo.innerHTML = ultimoSueldo.toString();
        this.lblcedulaSueldoSuperiorUltimo.innerHTML = cedulaSueldoSuperiorUltimo.toString();
        this.lblCantidadTrabajador.innerHTML = cantidadTrabajador.toString();
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map