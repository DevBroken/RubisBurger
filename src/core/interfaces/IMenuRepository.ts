// src/core/interfaces/IMenuRepository.ts
// I — Interfaces segregadas: el menú público solo necesita IMenuReader
// D — Los use-cases dependen de estas abstracciones, no de Firebase

import type { MenuItem } from '@core/entities/MenuItem';

/** Solo lectura — usado por el menú público (SSG) */
export interface IMenuReader {
    getAll(): Promise<MenuItem[]>;
    getByCategory(category: string): Promise<MenuItem[]>;
    getAvailable(): Promise<MenuItem[]>;
    getById(id: string): Promise<MenuItem | null>;
}

/** Solo escritura — usado por el admin */
export interface IMenuWriter {
    save(item: MenuItem): Promise<string>;         // retorna el ID guardado
    update(id: string, item: Partial<MenuItem>): Promise<void>;
    delete(id: string): Promise<void>;
    updateOrder(items: Array<{ id: string; order: number }>): Promise<void>;
}

/** Repositorio completo = Reader + Writer */
export interface IMenuRepository extends IMenuReader, IMenuWriter {}
