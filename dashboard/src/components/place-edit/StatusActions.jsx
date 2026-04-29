import Button from '../common/Button';
import { Save, CheckCircle, Globe, XCircle, RefreshCw } from 'lucide-react';

export default function StatusActions({ status, saving, onSave, onApprove, onPublish, onReject, onRetag }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
      <Button variant="secondary" disabled={saving} onClick={onRetag} style={{ gap: '6px' }}>
        <RefreshCw size={14} />
        AI Retag
      </Button>
      <Button variant="secondary" disabled={saving} onClick={onSave} style={{ gap: '6px' }}>
        <Save size={14} />
        Lưu
      </Button>
      {(status === 'ai_tagged' || status === 'reviewing') && (
        <Button variant="success" disabled={saving} onClick={onApprove} style={{ gap: '6px' }}>
          <CheckCircle size={14} />
          Duyệt
        </Button>
      )}
      {status === 'approved' && (
        <Button variant="success" disabled={saving} onClick={onPublish} style={{ gap: '6px' }}>
          <Globe size={14} />
          Publish
        </Button>
      )}
      <Button variant="danger" disabled={saving} onClick={onReject} style={{ gap: '6px' }}>
        <XCircle size={14} />
        Từ chối
      </Button>
    </div>
  );
}