export interface Category {
    id: string;
    name: string;
    description: string;
}

export interface Part {
    id: string;
    name: string;
    category: string;    // ObjectId reference stored as string
    brand: string;
    vehicle_type: 'car' | 'bike' | 'truck';
    purchase_price: number;
    selling_price: number;
    stock: number;
    created_at?: string;
}

export interface Sale {
    id?: string;
    part: string;          // part ObjectId
    user: string;          // user ObjectId
    quantity: number;
    price_at_sale?: number;
    total_amount?: number;
    created_at?: string;
    part_name?: string;
    user_name?: string;
}
