import type { AnnouncementStore } from './announcementStore.types';
import { jsonStore } from './jsonStore';
import { vercelKvStore } from './vercelKvStore';

export const announcementStore: AnnouncementStore =
  process.env.UPSTASH_KV_CITRINE_CHAIR_KV_REST_API_URL && process.env.UPSTASH_KV_CITRINE_CHAIR_KV_REST_API_TOKEN
    ? vercelKvStore
    : jsonStore;