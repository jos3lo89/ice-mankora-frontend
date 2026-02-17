import axiosInstance from "@/lib/axios";
import type { getSalesReportRes } from "../interfaces/report.interface";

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
}

export default new ReportService();
