// src/core/interfaces/IMediaRepository.ts
// I — Interfaz segregada solo para media

import type { MediaItem, MediaKey } from '@core/entities/Media';

export interface IMediaRepository {
    getAll():                    Promise<MediaItem[]>;
    getByKey(key: MediaKey):     Promise<MediaItem | null>;
    save(item: MediaItem):       Promise<void>;
}
