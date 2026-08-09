import DashboardLayout from "@/components/layout/DashboardLayout/DashboardLayout";

export default function Layout({ children }) {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}