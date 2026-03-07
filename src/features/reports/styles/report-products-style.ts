import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: "#ffffff",
    fontFamily: "Helvetica",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#059669",
    paddingBottom: 10,
  },
  titleContainer: {
    flexDirection: "column",
  },
  reportTitle: {
    fontSize: 24,
    color: "#1e293b",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  companyName: {
    fontSize: 10,
    color: "#64748b",
    letterSpacing: 2,
    marginTop: 2,
  },
  dateContainer: {
    textAlign: "right",
  },
  dateLabel: {
    fontSize: 9,
    color: "#64748b",
  },
  dateRange: {
    fontSize: 11,
    color: "#334155",
    fontWeight: "bold",
    marginTop: 2,
  },

  summaryCards: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
    gap: 15,
  },
  card: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#f8fafc",
    borderLeftWidth: 4,
  },
  cardPrimary: {
    borderLeftColor: "#059669",
  },
  cardAmber: {
    borderLeftColor: "#f59e0b",
  },
  cardEmerald: {
    borderLeftColor: "#10b981",
  },
  cardLabel: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 4,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
  },
  cardSubtext: {
    fontSize: 8,
    color: "#94a3b8",
    marginTop: 2,
  },

  table: {
    display: "flex",
    width: "auto",
    marginTop: 10,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  headerCell: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#475569",
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: "center",
  },
  cell: {
    fontSize: 10,
    color: "#334155",
    textAlign: "center",
  },
  cellRank: {
    width: "15%",
  },
  cellProduct: {
    width: "45%",
    textAlign: "left",
    fontWeight: "bold",
  },
  cellCategory: {
    width: "20%",
  },
  cellQuantity: {
    width: "20%",
    color: "#059669",
    fontWeight: "bold",
  },

  rankBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    fontSize: 10,
    textAlign: "center",
    maxWidth: 35,
    alignSelf: "center",
  },
  rankGold: {
    backgroundColor: "#fef3c7",
    color: "#92400e",
  },
  rankSilver: {
    backgroundColor: "#f1f5f9",
    color: "#475569",
  },
  rankBronze: {
    backgroundColor: "#ffedd5",
    color: "#9a3412",
  },
  rankOther: {
    backgroundColor: "transparent",
    color: "#64748b",
  },

  footer: {
    position: "absolute",
    bottom: 30,
    left: 30,
    right: 30,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 8,
    color: "#94a3b8",
  },
});
