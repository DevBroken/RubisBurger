// src/core/use-cases/UpdateBrandUseCase.ts
// S — Solo responsable de actualizar la información de marca

import { Brand, type BrandData }    from '@core/entities/Brand';
import type { IBrandRepository }    from '@core/interfaces/IBrandRepository';
import type { IStorageService }     from '@core/interfaces/IBrandRepository';

export class UpdateBrandUseCase {
    constructor(
        private readonly brandRepo:   IBrandRepository,
        private readonly storageSvc:  IStorageService,
    ) {}

    async updateInfo(input: Partial<Omit<BrandData, 'updatedAt' | 'logoUrl'>>): Promise<void> {
        const current = await this.brandRepo.get();
        const updated = Brand.create({ ...current, ...input });
        await this.brandRepo.save(updated);
    }

    async updateLogo(file: File): Promise<string> {
        const current = await this.brandRepo.get();

        // Eliminar logo anterior si existe
        if (current.logoUrl) {
            await this.storageSvc.deleteLogo(current.logoUrl).catch(() => {
                // No bloquear si falla el delete del logo anterior
            });
        }

        const newLogoUrl = await this.storageSvc.uploadLogo(file);
        const updated    = Brand.create({ ...current, logoUrl: newLogoUrl });
        await this.brandRepo.save(updated);
        return newLogoUrl;
    }

    async get(): Promise<Brand> {
        return this.brandRepo.get();
    }
}
