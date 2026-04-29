import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import TagSelector from './TagSelector';
import ImageGallery from './ImageGallery';
import AiSuggestionBadge from './AiSuggestionBadge';
import { AGE_RANGES, AUDIENCE_TAGS, CATEGORIES, TIME_SLOTS, VIBE_TAGS } from '../../utils/constants';
import { PenLine } from 'lucide-react';

export default function EditForm({ place, form, onChange, isAiSuggested }) {
  const ai = place?.ai_suggestions || {};

  return (
    <div className="dlt-card" style={{ padding: '20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px',
      }}>
        <PenLine size={16} style={{ color: 'var(--text-muted)' }} />
        <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 600 }}>Thông tin chỉnh sửa</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
          <div style={{ flex: 1 }}>
            <Select
              label="Category"
              options={CATEGORIES}
              value={form.category || ''}
              onChange={(e) => onChange('category', e.target.value)}
            />
          </div>
          <AiSuggestionBadge active={isAiSuggested('category')} />
        </div>

        <TagSelector
          label="Khung giờ"
          options={TIME_SLOTS}
          value={form.time_slots || []}
          aiSuggested={ai.time_slots || []}
          onChange={(v) => onChange('time_slots', v)}
        />

        <TagSelector
          label="Vibe tags"
          options={VIBE_TAGS}
          value={form.vibe_tags || []}
          aiSuggested={ai.vibe_tags || []}
          onChange={(v) => onChange('vibe_tags', v)}
        />

        <TagSelector
          label="Audience tags"
          options={AUDIENCE_TAGS}
          value={form.audience_tags || []}
          aiSuggested={ai.audience_tags || []}
          onChange={(v) => onChange('audience_tags', v)}
        />

        <Select
          label="Độ tuổi"
          options={AGE_RANGES}
          value={form.age_range || 'all'}
          onChange={(e) => onChange('age_range', e.target.value)}
        />

        <Input
          label="Giá trung bình"
          type="number"
          value={form.avg_price || ''}
          onChange={(e) => onChange('avg_price', Number(e.target.value || 0))}
        />

        <Textarea
          label="Mô tả tiếng Việt"
          rows={4}
          value={form.description_vi || ''}
          onChange={(e) => onChange('description_vi', e.target.value)}
        />

        <Textarea
          label="Tips"
          rows={3}
          value={form.tips || ''}
          onChange={(e) => onChange('tips', e.target.value)}
        />

        <ImageGallery images={place.images || []} selected={form.curated_images || []} onChange={(v) => onChange('curated_images', v)} />

        <Textarea
          label="Ghi chú editor"
          rows={2}
          value={form.editor_notes || ''}
          onChange={(e) => onChange('editor_notes', e.target.value)}
        />
      </div>
    </div>
  );
}