// src/core/entities/Media.ts
// S — Solo responsable de representar y validar los assets de medios del negocio

export type MediaKey = 'logo' | 'social' | 'decorative';

export interface MediaItemData {
    key:       MediaKey;
    url:       string;   // ruta local /images/xxx.png o URL de Storage
    alt:       string;
    active:    boolean;  // si false, no se muestra en el público
    updatedAt: Date;
}

export class MediaItem {
    readonly key:       MediaKey;
    readonly url:       string;
    readonly alt:       string;
    readonly active:    boolean;
    readonly updatedAt: Date;

    private constructor(data: MediaItemData) {
        this.key       = data.key;
        this.url       = data.url;
        this.alt       = data.alt;
        this.active    = data.active;
        this.updatedAt = data.updatedAt;
    }

    static create(data: Omit<MediaItemData, 'updatedAt'>): MediaItem {
        return new MediaItem({ ...data, updatedAt: new Date() });
    }

    static fromFirestore(data: Record<string, unknown>): MediaItem {
        return new MediaItem({
            key:       (data['key'] as MediaKey) ?? 'logo',
            url:       String(data['url']    ?? ''),
            alt:       String(data['alt']    ?? ''),
            active:    Boolean(data['active'] ?? true),
            updatedAt: data['updatedAt'] instanceof Date ? data['updatedAt'] : new Date(),
        });
    }

    toFirestore(): Omit<MediaItemData, 'key'> {
        return {
            url:       this.url,
            alt:       this.alt,
            active:    this.active,
            updatedAt: new Date(),
        };
    }
}

export const MEDIA_DEFAULTS: Record<MediaKey, Omit<MediaItemData, 'updatedAt'>> = {
    logo: {
        key:    'logo',
        url:    '/images/rubis.webp',
        alt:    'Logo de Rubis Hamburguesas',
        active: true,
    },
    social: {
        key:    'social',
        url:    '/images/Social-512.webp',
        alt:    'Rubis Hamburguesas - Smash Burgers 100% Casero',
        active: true,
    },
    decorative: {
        key:    'decorative',
        url:    '/images/watermark.webp',
        alt:    'Rubis Hamburguesas',
        active: false, // desactivada hasta que la quieran mostrar
    },
};
