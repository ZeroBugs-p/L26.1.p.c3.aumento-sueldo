export interface I_vTrabajador {
  get cedula(): string;
  get sueldo(): number;
  get tipo(): number;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
}
