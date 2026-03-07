import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { RankingProductsResponse } from "../interfaces/report.interface";
import { styles } from "../styles/report-products-style";

type Props = {
  data: RankingProductsResponse;
};

const ProductsReportPdf = ({ data }: Props) => {
  const getRankStyle = (ranking: number) => {
    switch (ranking) {
      case 1:
        return styles.rankGold;
      case 2:
        return styles.rankSilver;
      case 3:
        return styles.rankBronze;
      default:
        return styles.rankOther;
    }
  };

  const totalUnits = data.productos.reduce(
    (acc, curr) => acc + curr.cantidad_vendida,
    0,
  );

  return (
    <Document
      title={`Ranking de Productos ${data.fecha_inicio} a ${data.fecha_fin}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.reportTitle}>Ranking de Productos</Text>
            {/* <Text style={styles.companyName}>
              ICE MANKORA - SISTEMA DE REPORTES
            </Text> */}
          </View>
          <View style={styles.dateContainer}>
            <Text style={styles.dateLabel}>PERIODO SELECCIONADO</Text>
            <Text style={styles.dateRange}>
              {data.fecha_inicio} / {data.fecha_fin}
            </Text>
          </View>
        </View>

        <View style={styles.summaryCards}>
          <View style={[styles.card, styles.cardPrimary]}>
            <Text style={styles.cardLabel}>TOTAL PRODUCTOS</Text>
            <Text style={styles.cardValue}>{data.total_productos}</Text>
            <Text style={styles.cardSubtext}>Variedad en el ranking</Text>
          </View>
          <View style={[styles.card, styles.cardAmber]}>
            <Text style={styles.cardLabel}>LÍDER DE VENTAS</Text>
            <Text style={[styles.cardValue, { fontSize: 13 }]}>
              {data.productos[0]?.nombre || "N/A"}
            </Text>
            <Text style={styles.cardSubtext}>Producto estrella</Text>
          </View>
          <View style={[styles.card, styles.cardEmerald]}>
            <Text style={styles.cardLabel}>VOLUMEN TOTAL</Text>
            <Text style={styles.cardValue}>{totalUnits.toLocaleString()}</Text>
            <Text style={styles.cardSubtext}>Unidades vendidas</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerCell, { width: "15%" }]}>Pos.</Text>
            <Text
              style={[styles.headerCell, { width: "45%", textAlign: "left" }]}
            >
              Producto
            </Text>
            <Text style={[styles.headerCell, { width: "20%" }]}>Categoría</Text>
            <Text style={[styles.headerCell, { width: "20%" }]}>Unidades</Text>
          </View>

          {data.productos.map((item) => (
            <View key={item.productId} style={styles.tableRow}>
              <View style={[styles.cell, { width: "15%" }]}>
                <Text style={[styles.rankBadge, getRankStyle(item.ranking)]}>
                  {item.ranking}°
                </Text>
              </View>
              <Text style={[styles.cell, styles.cellProduct]}>
                {item.nombre}
              </Text>
              <Text style={[styles.cell, { width: "20%" }]}>
                {item.categoria}
              </Text>
              <Text style={[styles.cell, styles.cellQuantity]}>
                {item.cantidad_vendida.toLocaleString()}
              </Text>
            </View>
          ))}
        </View>

        {/* <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            Generado por Ice Mankora - © {new Date().getFullYear()}
          </Text>
          <Text
            style={styles.footerText}
            render={({ pageNumber, totalPages }) =>
              `Página ${pageNumber} de ${totalPages}`
            }
          />
        </View> */}
      </Page>
    </Document>
  );
};

export default ProductsReportPdf;
