import { useState } from 'react';
import PlaceFilters from '../components/places/PlaceFilters';
import BulkActions from '../components/places/BulkActions';
import PlaceTable from '../components/places/PlaceTable';
import Pagination from '../components/common/Pagination';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import { usePlaces } from '../hooks/usePlaces';
import { useToast } from '../hooks/useToast';
import { Inbox, Sparkles, Eye, CheckCircle, Globe, XCircle, Archive } from 'lucide-react';

const TABS = [
  { key: 'pending',   label: 'Chờ duyệt',   statuses: ['raw', 'ai_tagged', 'reviewing'], icon: Inbox },
  { key: 'approved',  label: 'Đã duyệt',    statuses: ['approved'],                      icon: CheckCircle },
  { key: 'published', label: 'Đã xuất bản',  statuses: ['published'],                     icon: Globe },
  { key: 'rejected',  label: 'Đã từ chối',   statuses: ['rejected'],                      icon: XCircle },
  { key: 'archived',  label: 'Lưu trữ',      statuses: ['archived'],                      icon: Archive },
];

export default function PlacesPage() {
  const [activeTab, setActiveTab] = useState('pending');
  const currentTab = TABS.find((t) => t.key === activeTab);

  const {
    places,
    loading,
    error,
    filters,
    setFilters,
    pagination,
    setPage,
    selectedIds,
    toggleSelect,
    selectAll,
    clearSelection,
    bulkPublish,
    bulkReject,
    reload,
    stats
  } = usePlaces({ tabStatuses: currentTab?.statuses });
  const { addToast } = useToast();

  function handleTabChange(tabKey) {
    setActiveTab(tabKey);
    clearSelection();
  }

  async function doBulkPublish() {
    try {
      await bulkPublish();
      addToast('Bulk publish thành công', 'success');
    } catch (e) {
      addToast(e.message, 'error');
    }
  }

  async function doBulkReject() {
    try {
      await bulkReject();
      addToast('Bulk reject thành công', 'success');
    } catch (e) {
      addToast(e.message, 'error');
    }
  }

  // Count per tab from stats
  function getTabCount(tab) {
    if (!stats) return null;
    return tab.statuses.reduce((sum, s) => sum + (stats[s] || 0), 0);
  }

  return (
    <div className="dlt-page">
      <div className="dlt-page-header">
        <h1 className="dlt-page-title">Quản lý địa điểm</h1>
        <p className="dlt-page-subtitle">Duyệt, chỉnh sửa và quản lý danh sách địa điểm</p>
      </div>

      {/* Tabs */}
      <div className="dlt-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="dlt-tabs">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const count = getTabCount(tab);
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                className={`dlt-tab${isActive ? ' dlt-tab--active' : ''}`}
                onClick={() => handleTabChange(tab.key)}
              >
                <Icon size={15} />
                {tab.label}
                {count != null && <span className="dlt-tab__count">{count}</span>}
              </button>
            );
          })}
        </div>

        {/* Filters inside the same card */}
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-default)' }}>
          <PlaceFilters filters={filters} onChange={setFilters} hideStatus />
        </div>

        {/* Bulk actions */}
        {selectedIds.size > 0 && (
          <div style={{ padding: '0 16px 12px' }}>
            <BulkActions
              count={selectedIds.size}
              onPublish={doBulkPublish}
              onReject={doBulkReject}
              onClear={clearSelection}
              activeTab={activeTab}
            />
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div style={{ padding: '40px 0' }}><Spinner /></div>
        ) : error ? (
          <div style={{ padding: '40px 16px' }}><EmptyState title="Không tải được danh sách" description={error} /></div>
        ) : places.length === 0 ? (
          <div style={{ padding: '40px 16px' }}>
            <EmptyState
              title={`Không có địa điểm nào ${currentTab?.label?.toLowerCase() || ''}`}
              description="Thử thay đổi bộ lọc hoặc chuyển sang tab khác"
            />
          </div>
        ) : (
          <>
            <PlaceTable
              places={places}
              selectedIds={selectedIds}
              onToggle={toggleSelect}
              onToggleAll={() => (selectedIds.size === places.length ? clearSelection() : selectAll())}
            />
            <div style={{ padding: '12px 16px' }}>
              <Pagination page={pagination.page} totalPages={pagination.totalPages} onChange={setPage} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}