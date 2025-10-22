export interface Credit {
  id?: number;
  nombreCliente: string;
  cedula: string;
  valorCredito: number;
  tasaInteres: number;
  plazoMeses: number;
  nombreComercial: string;
  fechaRegistro?: Date;
}
