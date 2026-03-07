import { useState, useMemo } from "react";
import { format, startOfDay } from "date-fns";
import { es } from "date-fns/locale";
import {
  Calendar as CalendarIcon,
  Search,
  ChevronLeft,
  ChevronRight,
  Trophy,
  TrendingUp,
  Package,
  Download,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { type DateRange } from "react-day-picker";
import { pdf, PDFDownloadLink } from "@react-pdf/renderer";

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
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

import { useGetRankingProducts } from "../hooks/useReport";
import ProductsReportPdf from "../pdf/ProductsReportPdf";

const ITEMS_PER_PAGE = 10;

const ProductsReportPage = () => {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: startOfDay(new Date()),
    to: startOfDay(new Date()),
  });

  const [queryParams, setQueryParams] = useState({
    fecha_inicio: format(new Date(), "yyyy-MM-dd"),
    fecha_fin: format(new Date(), "yyyy-MM-dd"),
  });

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, isFetching } =
    useGetRankingProducts(queryParams);

  const handleSearch = () => {
    if (dateRange?.from) {
      const start = format(dateRange.from, "yyyy-MM-dd");
      const end = dateRange.to
        ? format(dateRange.to, "yyyy-MM-dd")
        : format(dateRange.from, "yyyy-MM-dd");

      setQueryParams({
        fecha_inicio: start,
        fecha_fin: end,
      });
      setCurrentPage(1);
    }
  };

  const handleOpenInNewTab = async () => {
    if (!data) return;
    const blob = await pdf(<ProductsReportPdf data={data} />).toBlob();
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
    URL.revokeObjectURL(url);
  };

  const pdfFileName = `ranking-productos-${queryParams.fecha_inicio}-${queryParams.fecha_fin}.pdf`;

  const paginatedData = useMemo(() => {
    if (!data?.productos) return [];
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return data.productos.slice(start, start + ITEMS_PER_PAGE);
  }, [data?.productos, currentPage]);

  const totalPages = Math.ceil((data?.productos?.length || 0) / ITEMS_PER_PAGE);

  const getRankBadge = (ranking: number) => {
    switch (ranking) {
      case 1:
        return (
          <Badge className="bg-yellow-500 hover:bg-yellow-600 text-white border-none shadow-sm flex items-center gap-1">
            <Trophy className="h-3 w-3" /> 1°
          </Badge>
        );
      case 2:
        return (
          <Badge className="bg-slate-300 hover:bg-slate-400 text-slate-800 border-none shadow-sm">
            2°
          </Badge>
        );
      case 3:
        return (
          <Badge className="bg-amber-600 hover:bg-amber-700 text-white border-none shadow-sm">
            3°
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-muted-foreground">
            {ranking}°
          </Badge>
        );
    }
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <p className="text-destructive font-medium">
          Error al cargar el ranking de productos.
        </p>
        <Button onClick={() => handleSearch()} variant="outline">
          Reintentar
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-primary flex items-center gap-2">
            Ranking de Productos
          </h1>
          {/* <p className="text-muted-foreground">
            Visualiza los productos más vendidos en un periodo determinado.
          </p> */}
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date"
                variant={"outline"}
                className={cn(
                  "w-full sm:w-[300px] justify-start text-left font-normal border-primary/20 hover:border-primary/50 transition-all shadow-sm",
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
            {isFetching ? "Actualizando..." : "Filtrar"}
          </Button>

          {data && data.productos.length > 0 && (
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <PDFDownloadLink
                document={<ProductsReportPdf data={data} />}
                fileName={pdfFileName}
              >
                {({ loading: pdfLoading }) => (
                  <Button
                    disabled={pdfLoading}
                    className="w-full sm:w-auto bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-95 gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {pdfLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Generando...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>PDF</span>
                      </>
                    )}
                  </Button>
                )}
              </PDFDownloadLink>

              <Button
                variant="outline"
                onClick={handleOpenInNewTab}
                className="w-full sm:w-auto border-primary/20 bg-primary/5 text-primary font-bold hover:bg-primary/10 transition-all active:scale-95 gap-2"
                title="Abrir en nueva pestaña"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="sm:hidden lg:inline">Ver</span>
              </Button>
            </div>
          )}
        </div>
      </div>

      {isLoading ? (
        <ReportSkeleton />
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-none shadow-lg bg-linear-to-br from-primary/10 to-primary/5 hover:translate-y-[-2px] transition-transform duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-primary">
                  Total Productos Ranking
                </CardTitle>
                <Package className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {data?.total_productos || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  En el rango seleccionado
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-linear-to-br from-amber-500/10 to-amber-500/5 hover:translate-y-[-2px] transition-transform duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-amber-600">
                  Líder de Ventas
                </CardTitle>
                <Trophy className="h-5 w-5 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold truncate">
                  {data?.productos?.[0]?.nombre || "N/A"}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Producto mas solicitado
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-linear-to-br from-emerald-500/10 to-emerald-500/5 hover:translate-y-[-2px] transition-transform duration-300">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-emerald-600">
                  Volumen Total
                </CardTitle>
                <TrendingUp className="h-5 w-5 text-emerald-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {data?.productos
                    .reduce((acc, curr) => acc + curr.cantidad_vendida, 0)
                    .toLocaleString() || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Unidades totales vendidas
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Table Section */}
          <Card className="border-none shadow-xl overflow-hidden bg-card">
            <CardHeader className="bg-muted/30 pb-4 border-b">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                Detalle del Ranking
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead className="w-[100px] py-4 font-bold text-foreground">
                        Posición
                      </TableHead>
                      <TableHead className="py-4 font-bold text-foreground">
                        Producto
                      </TableHead>
                      <TableHead className="py-4 font-bold text-foreground">
                        Categoría
                      </TableHead>
                      <TableHead className="text-right font-bold text-foreground pr-8">
                        Cantidad Vendida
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
                          No hay productos registrados en este periodo.
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedData.map((item) => (
                        <TableRow
                          key={item.productId}
                          className="hover:bg-primary/5 transition-colors group cursor-default"
                        >
                          <TableCell className="font-medium pl-6">
                            {getRankBadge(item.ranking)}
                          </TableCell>
                          <TableCell className="font-semibold text-foreground/90 group-hover:text-primary transition-colors">
                            {item.nombre}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className="font-normal bg-secondary/10 text-secondary-foreground border-none"
                            >
                              {item.categoria}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right pr-8">
                            <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-sm font-bold bg-primary/10 text-primary border border-primary/20">
                              {item.cantidad_vendida.toLocaleString()}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination UI */}
              {totalPages > 1 && (
                <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t gap-4 bg-muted/5">
                  <p className="text-sm text-muted-foreground">
                    Mostrando{" "}
                    <span className="font-medium">
                      {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                    </span>{" "}
                    a{" "}
                    <span className="font-medium">
                      {Math.min(
                        currentPage * ITEMS_PER_PAGE,
                        data?.productos.length || 0,
                      )}
                    </span>{" "}
                    de{" "}
                    <span className="font-medium">
                      {data?.productos.length}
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
                                  "w-8 h-8 p-0 transition-all active:scale-90",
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
  <div className="space-y-8 animate-pulse">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="border-none shadow-md">
          <CardHeader className="pb-2">
            <Skeleton className="h-4 w-24" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-10 w-32" />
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
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

export default ProductsReportPage;
