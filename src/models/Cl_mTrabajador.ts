export default class Cl_mTrabajador {
  private _cedula: string = "";
  private _sueldo : number = 0;
  private _tipo: number = 0;

  constructor({
    cedula,
    sueldo,
    tipo,
  }: {
    cedula: string;
    sueldo: number;
    tipo: number;
  }) {
    this.cedula = cedula;
    this.sueldo = sueldo;
    this.tipo = tipo;
  }
  set cedula(value: string) {
    this._cedula = value;
  }
  get cedula(): string {
    return this._cedula;
  }
  set sueldo(value: number) {
    this._sueldo = +value;
  }
  get sueldo(): number {
    return this._sueldo;
  }
  set tipo(value: number) {
    this._tipo = +value;
  }
  get tipo(): number {
    return this._tipo;
  }
  aumento(){
    if(this.tipo === 1){
     return this.sueldo*0.20;
    }
    else{
      if(this.tipo === 2){
        return this.sueldo*0.10;
      }
      return 0;
    }
  }
   nuevoSueldo(){
      return this.sueldo + this.aumento();
    }
}
