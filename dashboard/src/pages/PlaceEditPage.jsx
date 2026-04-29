import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import RawDataPanel from '../components/place-edit/RawDataPanel';
import EditForm from '../components/place-edit/EditForm';
import StatusActions from '../components/place-edit/StatusActions';
import PlacePreview from '../components/place-edit/PlacePreview';
import { usePlace } from '../hooks/usePlace';
import { useToast } from '../hooks/useToast';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export default function PlaceEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { place, form, loading, error, saving, dirty, updateField, save, approve, publish, reject, retag, isAiSuggested } = usePlace(id);

  if (loading) return <Spinner />;
  if (error || !place) return <div className="dlt-page"><EmptyState title="Không tìm thấy địa điểm" description={error} /></div>;

  async function action(fn, successText) {
    try {
      await fn();
      addToast(successText, 'success');
    } catch (e) {
      addToast(e.message, 'error');
    }
  }

  return (
    <div className="dlt-page">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Button variant="secondary" onClick={() => navigate('/places')} style={{ padding: '6px 12px', gap: '4px' }}>
            <ArrowLeft size={15} />
            Quay lại
          </Button>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: 'var(--text-xl)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              letterSpacing: '-0.015em',
            }}>
              {place.name}
            </h1>
          </div>
        </div>
        <StatusActions
          status={place.status}
          saving={saving}
          onSave={() => action(save, 'Đã lưu thay đổi')}
          onApprove={() => action(approve, 'Đã duyệt')}
          onPublish={() => action(publish, 'Đã publish')}
          onReject={() => action(reject, 'Đã từ chối')}
          onRetag={() => action(retag, 'Đã gửi retag')}
        />
      </div>

      <div className="dlt-split-2">
        <RawDataPanel place={place} />
        <EditForm place={place} form={form} onChange={updateField} isAiSuggested={isAiSuggested} />
      </div>

      <PlacePreview form={form} status={place.status} place={place} />

      {dirty && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 14px',
          background: 'var(--accent-warning-light)',
          border: '1px solid #fed7aa',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--text-sm)',
          color: 'var(--accent-warning)',
          fontWeight: 500,
        }}>
          <AlertCircle size={14} />
          Bạn có thay đổi chưa lưu
        </div>
      )}
    </div>
  );
}