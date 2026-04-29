import { useCallback, useEffect, useMemo, useState } from 'react';
import { useApi } from './useApi';

const EDITABLE_FIELDS = [
  'category',
  'time_slots',
  'vibe_tags',
  'audience_tags',
  'age_range',
  'avg_price',
  'description_vi',
  'tips',
  'curated_images',
  'editor_notes'
];

const ARRAY_FIELDS = new Set(['time_slots', 'vibe_tags', 'audience_tags', 'curated_images']);

export function usePlace(placeId) {
  const api = useApi();
  const [place, setPlace] = useState(null);
  const [form, setForm] = useState({});
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPlace = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.get(`/admin/places/${placeId}`);
      setPlace(data);
      const nextForm = {};
      for (const key of EDITABLE_FIELDS) {
        if (ARRAY_FIELDS.has(key)) {
          nextForm[key] = Array.isArray(data[key]) ? data[key] : [];
        } else {
          nextForm[key] = data[key] ?? '';
        }
      }
      setForm(nextForm);
      setDirty(false);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [api, placeId]);

  useEffect(() => {
    if (placeId) fetchPlace();
  }, [placeId, fetchPlace]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setDirty(true);
  }

  async function save() {
    setSaving(true);
    try {
      const payload = {};
      for (const key of EDITABLE_FIELDS) payload[key] = form[key];
      const res = await api.put(`/admin/places/${placeId}`, payload);
      setPlace((prev) => ({ ...prev, ...payload, status: res.status, updated_at: res.updated_at }));
      setDirty(false);
      return res;
    } finally {
      setSaving(false);
    }
  }

  async function approve() {
    const res = await api.post(`/admin/places/${placeId}/approve`, {});
    setPlace((prev) => ({ ...prev, status: res.status }));
    return res;
  }

  async function publish() {
    const res = await api.post(`/admin/places/${placeId}/publish`, {});
    setPlace((prev) => ({ ...prev, status: res.status }));
    return res;
  }

  async function reject() {
    const res = await api.post(`/admin/places/${placeId}/reject`, {});
    setPlace((prev) => ({ ...prev, status: res.status }));
    return res;
  }

  async function retag() {
    return api.post(`/admin/places/${placeId}/retag`, {});
  }

  const isAiSuggested = useMemo(
    () => (field) => {
      if (!place?.ai_suggestions) return false;
      return JSON.stringify(form[field]) === JSON.stringify(place.ai_suggestions[field]);
    },
    [form, place]
  );

  return {
    place,
    form,
    dirty,
    saving,
    loading,
    error,
    updateField,
    save,
    approve,
    publish,
    reject,
    retag,
    isAiSuggested,
    reload: fetchPlace
  };
}