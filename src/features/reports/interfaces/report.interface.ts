export interface getSalesReportRes {
  rango: Rango;
  resumen_global: ResumenGlobal;
  reporte_diario: ReporteDiario[];
  detalle_productos: DetalleProducto[];
}

export interface Rango {
  inicio: string;
  fin: string;
}

export interface ResumenGlobal {
  total_recaudado: number;
  tickets_emitidos: number;
}

export interface ReporteDiario {
  fecha: string;
  tickets: number;
  total: number;
}

export interface DetalleProducto {
  producto: string;
  cantidad: number;
  precio_unitario: number;
  total_vendido: number;
}

// report ranking products
export interface RankingProductsResponse {
  fecha_inicio: string;
  fecha_fin: string;
  total_productos: number;
  productos: Producto[];
}

export interface Producto {
  ranking: number;
  productId: string;
  nombre: string;
  categoria: string;
  cantidad_vendida: number;
}
