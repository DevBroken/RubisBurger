// src/lib/container.ts
// D — Único lugar donde se resuelven las dependencias concretas
// Para testear: solo cambiar las implementaciones aquí

import { FirebaseMenuRepository }    from '@infra/firebase/FirebaseMenuRepository';
import { FirebaseBrandRepository }   from '@infra/firebase/FirebaseBrandRepository';
import { FirebaseStorageService }    from '@infra/firebase/FirebaseBrandRepository';
import { GetMenuUseCase }            from '@core/use-cases/GetMenuUseCase';
import { SaveMenuItemUseCase }       from '@core/use-cases/SaveMenuItemUseCase';
import { DeleteMenuItemUseCase }     from '@core/use-cases/DeleteMenuItemUseCase';
import { UpdateBrandUseCase }        from '@core/use-cases/UpdateBrandUseCase';

// Singletons — se crean una sola vez por proceso
const menuRepo    = new FirebaseMenuRepository();
const brandRepo   = new FirebaseBrandRepository();
const storageRepo = new FirebaseStorageService();

export const container = {
    // Repositories — disponibles para uso directo si hace falta
    menuRepository:  menuRepo,
    brandRepository: brandRepo,
    storageService:  storageRepo,

    // Use Cases — lógica de negocio encapsulada
    getMenu:        new GetMenuUseCase(menuRepo),
    saveMenuItem:   new SaveMenuItemUseCase(menuRepo),
    deleteMenuItem: new DeleteMenuItemUseCase(menuRepo),
    updateBrand:    new UpdateBrandUseCase(brandRepo, storageRepo),
} as const;

export type Container = typeof container;
