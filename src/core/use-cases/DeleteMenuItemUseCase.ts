// src/core/use-cases/DeleteMenuItemUseCase.ts
// S — Solo responsable de eliminar un item con validación previa

import type { IMenuRepository } from '@core/interfaces/IMenuRepository';

export class DeleteMenuItemUseCase {
    // D — Depende de la abstracción, no de Firebase
    constructor(private readonly menuRepo: IMenuRepository) {}

    async execute(id: string): Promise<void> {
        if (!id || id.trim().length === 0) {
            throw new Error('DeleteMenuItemUseCase: el ID es obligatorio');
        }

        const item = await this.menuRepo.getById(id);
        if (!item) {
            throw new Error(`DeleteMenuItemUseCase: item "${id}" no encontrado`);
        }

        await this.menuRepo.delete(id);
    }
}
