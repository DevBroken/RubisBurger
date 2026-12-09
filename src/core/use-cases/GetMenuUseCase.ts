// src/core/use-cases/GetMenuUseCase.ts
// S — Solo obtiene y organiza el menú para su presentación

import type { IMenuReader } from '@core/interfaces/IMenuRepository';
import type { MenuItem }     from '@core/entities/MenuItem';

export interface MenuByCategory {
    category: string;
    items: MenuItem[];
}

export class GetMenuUseCase {
    // D — Depende de la abstracción, no de Firebase
    constructor(private readonly menuReader: IMenuReader) {}

    async execute(): Promise<MenuByCategory[]> {
        const items = await this.menuReader.getAvailable();
        return this.groupByCategory(items);
    }

    async executeForAdmin(): Promise<MenuByCategory[]> {
        const items = await this.menuReader.getAll();
        return this.groupByCategory(items);
    }

    private groupByCategory(items: MenuItem[]): MenuByCategory[] {
        const sorted = [...items].sort((a, b) => a.order - b.order);
        const map    = new Map<string, MenuItem[]>();

        for (const item of sorted) {
            const existing = map.get(item.category) ?? [];
            map.set(item.category, [...existing, item]);
        }

        return Array.from(map.entries()).map(([category, items]) => ({
            category,
            items,
        }));
    }
}
