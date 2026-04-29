import StatsCards from '../components/dashboard/StatsCards';
import CategoryChart from '../components/dashboard/CategoryChart';
import RecentPlaces from '../components/dashboard/RecentPlaces';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { useDashboard } from '../hooks/useDashboard';

export default function DashboardPage() {
  const { loading, error, stats, recentPlaces, categoryStats } = useDashboard();
  const statsMap = Object.fromEntries((stats || []).map((item) => [item.status, item.count]));

  if (loading) return <Spinner />;
  if (error) return <div className="dlt-page"><EmptyState title="Không tải được dashboard" description={error} /></div>;

  return (
    <div className="dlt-page">
      <div className="dlt-page-header">
        <h1 className="dlt-page-title">Tổng quan dữ liệu</h1>
        <p className="dlt-page-subtitle">Theo dõi trạng thái và tình trạng xử lý địa điểm</p>
      </div>
      <StatsCards stats={statsMap} />
      <div className="dlt-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <CategoryChart data={categoryStats} />
        <RecentPlaces items={recentPlaces} />
      </div>
    </div>
  );
}