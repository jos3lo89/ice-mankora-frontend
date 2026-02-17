import { useState, useMemo } from "react";
import { format, startOfDay } from "date-fns";
import { es } from "date-fns/locale";
import {
  Calendar as CalendarIcon,
  Search,
  ChevronLeft,
  ChevronRight,
  Package,
  CircleDollarSign,
} from "lucide-react";
import { type DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { useGetSalesReports } from "../hooks/useReport";

const ITEMS_PER_PAGE = 15;

const SalesReportPage = () => {
  // 1. Estado del Formulario: Lo que el usuario selecciona en el calendario
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: startOfDay(new Date()),
    to: startOfDay(new Date()),
  });

  // 2. Estado del Query: Lo que dispara el refetch del hook
  const [queryParams, setQueryParams] = useState({
    startDate: format(new Date(), "yyyy-MM-dd"),
    endDate: format(new Date(), "yyyy-MM-dd"),
  });

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, isFetching } = useGetSalesReports(
    queryParams.startDate,
    queryParams.endDate,
  );

  const handleSearch = () => {
    if (dateRange?.from) {
      const start = format(dateRange.from, "yyyy-MM-dd");
      const end = dateRange.to
        ? format(dateRange.to, "yyyy-MM-dd")
        : format(dateRange.from, "yyyy-MM-dd");

      setQueryParams({
        startDate: start,
        endDate: end,
      });
      setCurrentPage(1); // Reset pagination on new search
    }
  };

  // Paginación de frontend
  const paginatedData = useMemo(() => {
    if (!data?.detalle_productos) return [];
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return data.detalle_productos.slice(start, start + ITEMS_PER_PAGE);
  }, [data?.detalle_productos, currentPage]);

  const totalPages = Math.ceil(
    (data?.detalle_productos?.length || 0) / ITEMS_PER_PAGE,
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-PE", {
      style: "currency",
      currency: "PEN",
    }).format(value);
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <p className="text-destructive font-medium">
          Error al cargar el reporte de ventas.
        </p>
        <Button onClick={() => handleSearch()} variant="outline">
          Reintentar
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-8 animate-in fade-in duration-500">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-primary">
            Reportes
          </h1>
          {/* <p className="text-muted-foreground">
            Consulta el detalle de tus ventas por rango de fechas.
          </p> */}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date"
                variant={"outline"}
                className={cn(
                  "w-full sm:w-[300px] justify-start text-left font-normal border-primary/20 hover:border-primary/50",
                  !dateRange && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                {dateRange?.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "LLL dd, y", { locale: es })} -{" "}
                      {format(dateRange.to, "LLL dd, y", { locale: es })}
                    </>
                  ) : (
                    format(dateRange.from, "LLL dd, y", { locale: es })
                  )
                ) : (
                  <span>Selecciona un rango</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange?.from}
                selected={dateRange}
                onSelect={setDateRange}
                numberOfMonths={2}
                locale={es}
              />
            </PopoverContent>
          </Popover>

          <Button
            onClick={handleSearch}
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white transition-all shadow-md active:scale-95"
            disabled={!dateRange?.from || isFetching}
          >
            <Search className="mr-2 h-4 w-4" />
            {isFetching ? "Buscando..." : "Buscar"}
          </Button>
        </div>
      </div>

      {isLoading ? (
        <ReportSkeleton />
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-none shadow-lg bg-linear-to-br from-primary/10 to-primary/5">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-primary">
                  Total Recaudado
                </CardTitle>
                <CircleDollarSign className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {formatCurrency(data?.resumen_global.total_recaudado || 0)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  En el rango seleccionado
                </p>
              </CardContent>
            </Card>

            {/* <Card className="border-none shadow-lg bg-gradient-to-br from-secondary/10 to-secondary/5">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-secondary">
                  Tickets Emitidos
                </CardTitle>
                <Ticket className="h-5 w-5 text-secondary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {data?.resumen_global.tickets_emitidos || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Total de operaciones
                </p>
              </CardContent>
            </Card> */}

            <Card className="border-none shadow-lg bg-linear-to-br from-accent/20 to-accent/10">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-foreground">
                  Productos Vendidos
                </CardTitle>
                <Package className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {data?.detalle_productos.length || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Variedad de productos
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Table Section */}
          <Card className="border-none shadow-xl overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                Detalle de Productos Vendidos
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead className="py-4 font-bold text-foreground">
                        Producto
                      </TableHead>
                      <TableHead className="text-center font-bold text-foreground">
                        Cantidad
                      </TableHead>
                      <TableHead className="text-right font-bold text-foreground">
                        P. Unitario
                      </TableHead>
                      <TableHead className="text-right font-bold text-foreground">
                        Total
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedData.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={4}
                          className="h-32 text-center text-muted-foreground"
                        >
                          No hay ventas registradas en este periodo.
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedData.map((item, index) => (
                        <TableRow
                          key={`${item.producto}-${index}`}
                          className="hover:bg-primary/5 transition-colors group"
                        >
                          <TableCell className="font-medium">
                            {item.producto}
                          </TableCell>
                          <TableCell className="text-center">
                            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20">
                              {item.cantidad}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            {formatCurrency(item.precio_unitario)}
                          </TableCell>
                          <TableCell className="text-right font-semibold">
                            {formatCurrency(item.total_vendido)}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                  {data && data.detalle_productos.length > 0 && (
                    <TableFooter>
                      <TableRow className="bg-muted/20">
                        <TableCell colSpan={3} className="text-lg font-bold">
                          Total General
                        </TableCell>
                        <TableCell className="text-right text-lg font-black text-primary">
                          {formatCurrency(data.resumen_global.total_recaudado)}
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  )}
                </Table>
              </div>

              {/* Pagination UI */}
              {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t gap-4">
                  <p className="text-sm text-muted-foreground">
                    Mostrando{" "}
                    <span className="font-medium">
                      {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                    </span>{" "}
                    a{" "}
                    <span className="font-medium">
                      {Math.min(
                        currentPage * ITEMS_PER_PAGE,
                        data?.detalle_productos.length || 0,
                      )}
                    </span>{" "}
                    de{" "}
                    <span className="font-medium">
                      {data?.detalle_productos.length}
                    </span>{" "}
                    productos
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="border-primary/20 hover:border-primary/50"
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Anterior
                    </Button>

                    <div className="flex items-center gap-1 mx-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter((p) => {
                          // Lógica simplificada de paginación para móviles
                          if (totalPages <= 5) return true;
                          return (
                            p === 1 ||
                            p === totalPages ||
                            Math.abs(p - currentPage) <= 1
                          );
                        })
                        .map((p, i, arr) => {
                          const showEllipsisStart =
                            i > 0 && p !== arr[i - 1] + 1;
                          return (
                            <div key={p} className="flex items-center">
                              {showEllipsisStart && (
                                <span className="px-1 text-muted-foreground">
                                  ...
                                </span>
                              )}
                              <Button
                                size="sm"
                                variant={
                                  currentPage === p ? "default" : "ghost"
                                }
                                onClick={() => setCurrentPage(p)}
                                className={cn(
                                  "w-8 h-8 p-0 transition-transform active:scale-90",
                                  currentPage === p
                                    ? "bg-primary text-white shadow-md shadow-primary/20"
                                    : "hover:bg-primary/10",
                                )}
                              >
                                {p}
                              </Button>
                            </div>
                          );
                        })}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="border-primary/20 hover:border-primary/50"
                    >
                      Siguiente
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

const ReportSkeleton = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="border-none shadow-md">
          <CardHeader className="pb-2">
            <Skeleton className="h-4 w-24" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-32" />
          </CardContent>
        </Card>
      ))}
    </div>
    <Card className="border-none shadow-lg">
      <CardHeader>
        <Skeleton className="h-6 w-48" />
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-2 p-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

export default SalesReportPage;
