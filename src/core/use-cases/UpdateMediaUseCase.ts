// src/core/use-cases/UpdateMediaUseCase.ts
// S — Solo responsable de actualizar un asset de media

import { MediaItem, type MediaKey } from '@core/entities/Media';
import type { IMediaRepository }    from '@core/interfaces/IMediaRepository';

export class UpdateMediaUseCase {
    constructor(private readonly mediaRepo: IMediaRepository) {}

    async execute(key: MediaKey, url: string, alt: string, active: boolean): Promise<void> {
        const item = MediaItem.create({ key, url, alt, active });
        await this.mediaRepo.save(item);
    }

    async getAll() {
        return this.mediaRepo.getAll();
    }

    async getByKey(key: MediaKey) {
        return this.mediaRepo.getByKey(key);
    }
}
