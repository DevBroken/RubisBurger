// src/core/interfaces/IBrandRepository.ts
import type { Brand } from '@core/entities/Brand';

export interface IBrandRepository {
    get(): Promise<Brand>;
    save(brand: Brand): Promise<void>;
}

// src/core/interfaces/IStorageService.ts — en el mismo archivo para simplificar
export interface IStorageService {
    uploadLogo(file: File): Promise<string>;   // retorna URL pública
    deleteLogo(url: string): Promise<void>;
}
