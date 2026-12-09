// src/core/entities/MenuItem.ts
// S — Solo responsable de representar y validar un item del menú

export type MenuItemCategory = string; // Dinámico, viene de Firestore

export interface MenuItemData {
    id: string;
    name: string;
    description: string;
    price: string;          // string para manejar "$2.500" o vacío
    category: MenuItemCategory;
    tag: string;            // chip decorativo ("Especial", "Nuevo"…)
    featured: boolean;      // ocupa columna completa
    available: boolean;     // visible en el menú público
    imageUrl: string;       // URL de Firebase Storage (puede estar vacío)
    order: number;          // orden de aparición
    createdAt: Date;
    updatedAt: Date;
}

export class MenuItem {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly price: string;
    readonly category: MenuItemCategory;
    readonly tag: string;
    readonly featured: boolean;
    readonly available: boolean;
    readonly imageUrl: string;
    readonly order: number;
    readonly createdAt: Date;
    readonly updatedAt: Date;

    private constructor(data: MenuItemData) {
        this.id          = data.id;
        this.name        = data.name;
        this.description = data.description;
        this.price       = data.price;
        this.category    = data.category;
        this.tag         = data.tag;
        this.featured    = data.featured;
        this.available   = data.available;
        this.imageUrl    = data.imageUrl;
        this.order       = data.order;
        this.createdAt   = data.createdAt;
        this.updatedAt   = data.updatedAt;
    }

    /** Factory con validación — nunca crea un MenuItem inválido */
    static create(data: Omit<MenuItemData, 'createdAt' | 'updatedAt'>): MenuItem {
        MenuItem.validate(data);
        return new MenuItem({
            ...data,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
    }

    static fromFirestore(id: string, data: Record<string, unknown>): MenuItem {
        return new MenuItem({
            id,
            name:        String(data['name']        ?? ''),
            description: String(data['description'] ?? ''),
            price:       String(data['price']       ?? ''),
            category:    String(data['category']    ?? 'General'),
            tag:         String(data['tag']         ?? ''),
            featured:    Boolean(data['featured']   ?? false),
            available:   Boolean(data['available']  ?? true),
            imageUrl:    String(data['imageUrl']    ?? ''),
            order:       Number(data['order']       ?? 0),
            createdAt:   data['createdAt'] instanceof Date ? data['createdAt'] : new Date(),
            updatedAt:   data['updatedAt'] instanceof Date ? data['updatedAt'] : new Date(),
        });
    }

    toFirestore(): Omit<MenuItemData, 'id'> {
        return {
            name:        this.name,
            description: this.description,
            price:       this.price,
            category:    this.category,
            tag:         this.tag,
            featured:    this.featured,
            available:   this.available,
            imageUrl:    this.imageUrl,
            order:       this.order,
            createdAt:   this.createdAt,
            updatedAt:   new Date(),
        };
    }

    private static validate(data: Partial<MenuItemData>): void {
        if (!data.name || data.name.trim().length === 0) {
            throw new Error('MenuItem: el nombre es obligatorio');
        }
        if (data.name.length > 80) {
            throw new Error('MenuItem: el nombre no puede superar 80 caracteres');
        }
    }
}
