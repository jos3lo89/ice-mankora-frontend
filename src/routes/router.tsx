import { createBrowserRouter } from "react-router-dom";
import { Suspense } from "react";
import AuthLayout from "@/layout/AuthLayout";
import MozoLayout from "@/layout/MozoLayout";
import CajaLayout from "@/layout/CajaLayout";
import GuestGuard from "@/guards/GuestGuard";
import RoleGuard from "@/guards/RoleGuard";
import RootRedirect from "@/components/RootRedirect";
import { Roles } from "@/enums/roles.enum";
import {
  CashRegisterDetailsPage,
  CashRegisterPage,
  CashRegisterPDFView,
  CategoriesManagementPage,
  DashboardAdminPage,
  DashboardCajaPage,
  FloorMapPage,
  NotFound,
  ProductsPage,
  ProductsReportPage,
  RegisterUserPage,
  SalesReportPage,
  SignInPage,
  SplitBillPage,
  TableDetailMozo,
  TableDetailPage,
  TakeOrderPage,
  UserProfile,
} from "./lazy";
import Loading from "@/components/Loading";
import AuthGuard from "@/guards/AuthGuard";
import AdminLayout from "@/layout/AdminLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },

  {
    element: (
      <GuestGuard>
        <AuthLayout />
      </GuestGuard>
    ),
    children: [
      {
        path: "/login",
        element: (
          <Suspense fallback={<Loading />}>
            <SignInPage />
          </Suspense>
        ),
      },
    ],
  },

  {
    element: (
      <AuthGuard>
        <RoleGuard allowedRoles={[Roles.ADMIN]}>
          <AdminLayout />
        </RoleGuard>
      </AuthGuard>
    ),
    children: [
      {
        path: "/admin/dashboard",
        element: (
          <Suspense fallback={<Loading />}>
            <DashboardAdminPage />
          </Suspense>
        ),
      },
      {
        path: "/admin/profile",
        element: (
          <Suspense fallback={<Loading />}>
            <UserProfile />
          </Suspense>
        ),
      },

      {
        path: "/admin/register-user",
        element: (
          <Suspense fallback={<Loading />}>
            <RegisterUserPage />
          </Suspense>
        ),
      },

      {
        path: "/admin/products",
        element: (
          <Suspense fallback={<Loading />}>
            <ProductsPage />
          </Suspense>
        ),
      },
      {
        path: "/admin/cash-register",
        element: (
          <Suspense fallback={<Loading />}>
            <CashRegisterPage />
          </Suspense>
        ),
      },
      {
        path: "/admin/cash-register/:id",
        element: (
          <Suspense fallback={<Loading />}>
            <CashRegisterDetailsPage />
          </Suspense>
        ),
      },
      {
        path: "/admin/cash-register/:id/pdf",
        element: (
          <Suspense fallback={<Loading />}>
            <CashRegisterPDFView />
          </Suspense>
        ),
      },
      {
        path: "/admin/categories-management",
        element: (
          <Suspense fallback={<Loading />}>
            <CategoriesManagementPage />
          </Suspense>
        ),
      },
      {
        path: "/admin/sales-report",
        element: (
          <Suspense fallback={<Loading />}>
            <SalesReportPage />
          </Suspense>
        ),
      },
      {
        path: "/admin/products-report",
        element: (
          <Suspense fallback={<Loading />}>
            <ProductsReportPage />
          </Suspense>
        ),
      },
    ],
  },

  {
    path: "mozo",
    element: (
      <RoleGuard allowedRoles={[Roles.MOZO]}>
        <MozoLayout />
      </RoleGuard>
    ),
    children: [
      {
        path: "map",
        element: (
          <Suspense fallback={<Loading />}>
            <FloorMapPage />
          </Suspense>
        ),
      },
      {
        path: "order/new",
        element: (
          <Suspense fallback={<Loading />}>
            <TakeOrderPage />
          </Suspense>
        ),
      },

      {
        path: "table/:id/detail",
        element: (
          <Suspense fallback={<Loading />}>
            <TableDetailMozo />
          </Suspense>
        ),
      },
    ],
  },

  {
    path: "/caja",
    element: (
      <RoleGuard allowedRoles={[Roles.CAJERO, Roles.ADMIN]}>
        <CajaLayout />
      </RoleGuard>
    ),
    children: [
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<Loading />}>
            <DashboardCajaPage />
          </Suspense>
        ),
      },
      {
        path: "map",
        element: (
          <Suspense fallback={<Loading />}>
            <FloorMapPage />
          </Suspense>
        ),
      },
      {
        path: "profile",
        element: (
          <Suspense fallback={<Loading />}>
            <UserProfile />
          </Suspense>
        ),
      },
      {
        path: "mesas",
        element: (
          <Suspense fallback={<Loading />}>
            <FloorMapPage />
          </Suspense>
        ),
      },
      {
        path: "table/:id/details",
        element: (
          <Suspense fallback={<Loading />}>
            <TableDetailPage />
          </Suspense>
        ),
      },
      {
        path: "table/:id/split",
        element: (
          <Suspense fallback={<Loading />}>
            <SplitBillPage />
          </Suspense>
        ),
      },
      {
        path: "cash-register",
        element: (
          <Suspense fallback={<Loading />}>
            <CashRegisterPage />
          </Suspense>
        ),
      },
      {
        path: "cash-register/:id",
        element: (
          <Suspense fallback={<Loading />}>
            <CashRegisterDetailsPage />
          </Suspense>
        ),
      },
      {
        path: "/caja/cash-register/:id/pdf",
        element: (
          <Suspense fallback={<Loading />}>
            <CashRegisterPDFView />
          </Suspense>
        ),
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);
