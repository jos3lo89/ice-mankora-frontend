import { useQuery } from "@tanstack/react-query";
import reportService from "../services/report.service";

export const useGetSalesReports = (startDate: string, endDate: string) => {
  return useQuery({
    queryKey: ["sales-reports", startDate, endDate],
    queryFn: () => reportService.getSalesReports(startDate, endDate),
  });
};
