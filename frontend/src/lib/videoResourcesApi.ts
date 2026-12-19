export interface BackendVideoResource {
  id: string;
  import_id: string;
  subject_id: string;
  module_id: string;
  topic_id: string;
  subtopic_id?: string | null;
  title: string;
  description?: string;
  resource_type: string;
  source_url: string;
  video_url?: string | null;
  youtube_video_id?: string | null;
  thumbnail_url?: string | null;
  channel_name?: string | null;
  language?: string | null;
  display_order?: number;
  review_status: "pending_review" | "approved" | "rejected";
  is_embeddable?: boolean | null;
  is_active?: boolean;
  verified_at?: string | null;
}

export interface VideoReviewPayload {
  import_id: string;
  module_id: string;
  topic_id: string;
  subtopic_id?: string | null;
  title: string;
  description?: string;
  source_url: string;
  channel_name?: string | null;
  language?: string;
  review_status: "approved" | "rejected" | "pending_review";
  rejection_reason?: string;
}

const getApiBase = () =>
  typeof window !== "undefined"
    ? "/api/v1"
    : process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export async function fetchSubjectVideoResources(
  subjectId: string,
  token: string,
  topicId?: string
): Promise<BackendVideoResource[]> {
  if (!token) return [];
  const q = topicId ? `?topic_id=${encodeURIComponent(topicId)}` : "";
  const res = await fetch(`${getApiBase()}/subjects/${encodeURIComponent(subjectId)}/video-resources${q}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return [];
  const data = await res.json().catch(() => ({}));
  return Array.isArray(data?.resources) ? data.resources : [];
}

export async function persistVideoReview(
  subjectId: string,
  payload: VideoReviewPayload,
  token: string
): Promise<BackendVideoResource> {
  const res = await fetch(`${getApiBase()}/subjects/${encodeURIComponent(subjectId)}/video-resources/review`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.detail || `Failed to save video review (HTTP ${res.status})`);
  }
  return data as BackendVideoResource;
}

export async function persistBulkVideoReview(
  subjectId: string,
  items: VideoReviewPayload[],
  token: string
): Promise<BackendVideoResource[]> {
  const res = await fetch(`${getApiBase()}/subjects/${encodeURIComponent(subjectId)}/video-resources/bulk-review`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.detail || `Failed to bulk approve videos (HTTP ${res.status})`);
  }
  return Array.isArray(data?.resources) ? data.resources : [];
}
