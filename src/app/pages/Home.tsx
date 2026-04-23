import { useRole } from '../contexts/RoleContext';
import { DashboardHub } from './DashboardHub';
import { PublicDashboard } from './public/PublicDashboard';
import { AreaDashboard } from './controller/AreaDashboard';

export function Home() {
  const { role } = useRole();
  
  if (role === 'admin') return <DashboardHub />;
  if (role === 'controller') return <AreaDashboard />;
  return <PublicDashboard />;
}