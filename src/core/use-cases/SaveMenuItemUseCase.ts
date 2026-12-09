// src/core/use-cases/SaveMenuItemUseCase.ts
// S — Solo responsable de guardar/actualizar un item del menú

import { MenuItem, type MenuItemData } from '@core/entities/MenuItem';
import type { IMenuWriter }            from '@core/interfaces/IMenuRepository';

export type SaveMenuItemInput = Omit<MenuItemData, 'id' | 'createdAt' | 'updatedAt'>;

export class SaveMenuItemUseCase {
    constructor(private readonly menuWriter: IMenuWriter) {}

    /** Crea un item nuevo */
    async create(input: SaveMenuItemInput): Promise<string> {
        const item = MenuItem.create({ id: '', ...input });
        return this.menuWriter.save(item);
    }

    /** Actualiza un item existente */
    async update(id: string, input: Partial<SaveMenuItemInput>): Promise<void> {
        await this.menuWriter.update(id, input);
    }

    /** Reordena múltiples items de una vez */
    async reorder(items: Array<{ id: string; order: number }>): Promise<void> {
        await this.menuWriter.updateOrder(items);
    }
}

// ─────────────────────────────────────────────────────────────────
// src/core/use-cases/DeleteMenuItemUseCase.ts
// S — Solo responsable de eliminar un item

import type { IMenuRepository } from '@core/interfaces/IMenuRepository';

export class DeleteMenuItemUseCase {
    constructor(private readonly menuRepo: IMenuRepository) {}

    async execute(id: string): Promise<void> {
        const item = await this.menuRepo.getById(id);
        if (!item) throw new Error(`DeleteMenuItemUseCase: item "${id}" no encontrado`);
        await this.menuRepo.delete(id);
    }
}
