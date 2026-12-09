// src/core/entities/Brand.ts
// S — Solo responsable de la información de marca del negocio

export interface BrandData {
    name: string;
    subName: string;
    slogan: string;
    address: string;
    instagram: string;
    whatsappNumber: string;
    whatsappMessage: string;
    logoUrl: string;
    categories: string[];
    updatedAt: Date;
}

export class Brand {
    readonly name: string;
    readonly subName: string;
    readonly slogan: string;
    readonly address: string;
    readonly instagram: string;
    readonly whatsappNumber: string;
    readonly whatsappMessage: string;
    readonly logoUrl: string;
    readonly categories: string[];
    readonly updatedAt: Date;

    private constructor(data: BrandData) {
        this.name             = data.name;
        this.subName          = data.subName;
        this.slogan           = data.slogan;
        this.address          = data.address;
        this.instagram        = data.instagram;
        this.whatsappNumber   = data.whatsappNumber;
        this.whatsappMessage  = data.whatsappMessage;
        this.logoUrl          = data.logoUrl;
        this.categories       = data.categories;
        this.updatedAt        = data.updatedAt;
    }

    static create(data: Omit<BrandData, 'updatedAt'>): Brand {
        Brand.validate(data);
        return new Brand({ ...data, updatedAt: new Date() });
    }

    static fromFirestore(data: Record<string, unknown>): Brand {
        return new Brand({
            name:            String(data['name']            ?? 'RUBIS'),
            subName:         String(data['subName']         ?? 'Hamburguesas'),
            slogan:          String(data['slogan']          ?? 'Smash Burgers · 100% Casero'),
            address:         String(data['address']         ?? ''),
            instagram:       String(data['instagram']       ?? 'rubis.burger'),
            whatsappNumber:  String(data['whatsappNumber']  ?? ''),
            whatsappMessage: String(data['whatsappMessage'] ?? 'Hola! Quiero hacer un pedido'),
            logoUrl:         String(data['logoUrl']         ?? ''),
            categories:      Array.isArray(data['categories']) ? (data['categories'] as string[]) : ['Hamburguesas', 'Extras'],
            updatedAt:       data['updatedAt'] instanceof Date ? data['updatedAt'] : new Date(),
        });
    }

    /** URL de WhatsApp listo para usar en <a href> */
    get whatsappUrl(): string {
        const msg = encodeURIComponent(this.whatsappMessage);
        return `https://wa.me/${this.whatsappNumber}?text=${msg}`;
    }

    get instagramUrl(): string {
        return `https://www.instagram.com/${this.instagram}/`;
    }

    toFirestore(): BrandData {
        return {
            name:            this.name,
            subName:         this.subName,
            slogan:          this.slogan,
            address:         this.address,
            instagram:       this.instagram,
            whatsappNumber:  this.whatsappNumber,
            whatsappMessage: this.whatsappMessage,
            logoUrl:         this.logoUrl,
            categories:      this.categories,
            updatedAt:       new Date(),
        };
    }

    private static validate(data: Partial<BrandData>): void {
        if (!data.name || data.name.trim().length === 0) {
            throw new Error('Brand: el nombre es obligatorio');
        }
        if (data.whatsappNumber && !/^\d{10,15}$/.test(data.whatsappNumber)) {
            throw new Error('Brand: el número de WhatsApp debe tener entre 10 y 15 dígitos');
        }
    }
}

/** Valores por defecto del negocio */
export const DEFAULT_BRAND: Omit<BrandData, 'updatedAt'> = {
    name:            'RUBIS',
    subName:         'Hamburguesas',
    slogan:          'Smash Burgers · 100% Casero',
    address:         'Paso de Uspallata 2405, Grand Bourg',
    instagram:       'rubis.burger',
    whatsappNumber:  '5491154797171',
    whatsappMessage: 'Hola! Quiero hacer un pedido',
    logoUrl:         '/images/rubis.webp',
    categories:      ['Hamburguesas', 'Extras'],
};
