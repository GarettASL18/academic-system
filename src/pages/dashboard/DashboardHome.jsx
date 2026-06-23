import {
  Users,
  ClipboardList,
  FileText,
  GraduationCap,
} from "lucide-react";

import PageHeader from "../../components/layout/PageHeader";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import RecentActivity from "../../components/dashboard/RecentActivity";

export default function DashboardHome() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Resumen general del Sistema de Registro Académico."
      />

      <WelcomeBanner />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
    title="Estudiantes"
    value="0"
    color="blue"
    icon={<Users size={34}/>}
/>

<StatCard
    title="Calificaciones"
    value="0"
    color="green"
    icon={<ClipboardList size={34}/>}
/>

<StatCard
    title="Reportes"
    value="0"
    color="orange"
    icon={<FileText size={34}/>}
/>

<StatCard
    title="Grados"
    value="6"
    color="purple"
    icon={<GraduationCap size={34}/>}
/>

      </div>

      <div className="mt-8">

        <RecentActivity />

      </div>
    </>
  );
}