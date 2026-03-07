import axiosInstance from "@/lib/axios";
import type {
  getSalesReportRes,
  RankingProductsResponse,
} from "../interfaces/report.interface";

class ReportService {
  private readonly baseUrl = "/reports";

  async getSalesReports(startDate: string, endDate: string) {
    const { data } = await axiosInstance.get<getSalesReportRes>(
      `${this.baseUrl}/sales`,
      {
        params: {
          startDate,
          endDate,
        },
      },
    );
    return data;
  }

  async getProductsReport(qry: {
    fecha_inicio: string;
    fecha_fin: string;
  }): Promise<RankingProductsResponse> {
    const { data } = await axiosInstance.get<RankingProductsResponse>(
      `${this.baseUrl}/products`,
      {
        params: qry,
      },
    );

    return data;
  }
}

export default new ReportService();
