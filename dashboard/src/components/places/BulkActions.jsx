import Button from '../common/Button';
import { CheckCircle, Globe, XCircle, X, RotateCcw } from 'lucide-react';

export default function BulkActions({ count, onPublish, onReject, onClear, activeTab }) {
  if (!count) return null;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 16px',
      background: 'var(--bg-muted)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-default)',
    }}>
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
        Đã chọn <strong style={{ color: 'var(--text-primary)' }}>{count}</strong> mục
      </span>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button variant="secondary" onClick={onClear} style={{ padding: '6px 12px' }}>
          <X size={14} />
          Bỏ chọn
        </Button>

        {/* Pending tab: Approve or Reject */}
        {activeTab === 'pending' && (
          <>
            <Button variant="success" onClick={onPublish} style={{ padding: '6px 12px' }}>
              <CheckCircle size={14} />
              Duyệt
            </Button>
            <Button variant="danger" onClick={onReject} style={{ padding: '6px 12px' }}>
              <XCircle size={14} />
              Từ chối
            </Button>
          </>
        )}

        {/* Approved tab: Publish or Reject */}
        {activeTab === 'approved' && (
          <>
            <Button variant="success" onClick={onPublish} style={{ padding: '6px 12px' }}>
              <Globe size={14} />
              Publish
            </Button>
            <Button variant="danger" onClick={onReject} style={{ padding: '6px 12px' }}>
              <XCircle size={14} />
              Từ chối
            </Button>
          </>
        )}

        {/* Published tab: only unpublish/reject */}
        {activeTab === 'published' && (
          <Button variant="danger" onClick={onReject} style={{ padding: '6px 12px' }}>
            <XCircle size={14} />
            Gỡ xuống
          </Button>
        )}

        {/* Rejected tab: restore */}
        {activeTab === 'rejected' && (
          <Button variant="success" onClick={onPublish} style={{ padding: '6px 12px' }}>
            <RotateCcw size={14} />
            Khôi phục
          </Button>
        )}
      </div>
    </div>
  );
}