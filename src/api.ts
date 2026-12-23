export const API_BASE_URL = 'https://ecommerce.api.pierre-jehan.com';

type ResourceType = 'Category' | 'MediaObject' | 'Product';

interface Resource {
    '@id': string,
    '@type': ResourceType,
    id: number,
}

interface CollectionBase {
    '@context': string,
    '@id': string,
    '@type': 'hydra:Collection',
    totalItems?: number,
    'hydra:totalItems'?: number,
    view?: { next?: string},
    'hydra:view'?: {'hydra:next'?: string}
}

interface CollectionV1<T> extends CollectionBase {
    'hydra:member': T[],
    member?: never
}

interface CollectionV2<T> extends CollectionBase {
    member: T[],
    'hydra:member'?: never
}

type Collection<T> = CollectionV1<T> | CollectionV2<T>;

export interface Category extends Resource {
    '@type': 'Category',
    name: string,
    shortcuts: string[]
}

export interface MediaObject extends Resource {
    '@type': 'MediaObject',
    contentUrl: string
}

export interface Product extends Resource {
    '@type': 'Product',
    name: string,
    description: string,
    price: number,
    quantity: number,
    category: Category,
    image: MediaObject
}

export interface CartProduct extends Product {
    cartQty: number
}

function isProduct(resource: Resource): resource is Product {
    return resource['@type'] === 'Product';
}

export async function getCollection<T extends Resource>(url: string): Promise<{ items: T[], total: number, next: string | null}> {
    const response = await fetch(API_BASE_URL + url);
    const data = await response.json() as Collection<T>;
    let items = data.member ?? data['hydra:member'];
    items = items.map(item => {
        if (isProduct(item)) {
            return { ...item, price: Number(item.price), quantity: Number(item.quantity) }
        }
        return item;
    });
    return {
        items,
        total: data.totalItems ?? data['hydra:totalItems'] ?? 0,
        next: data.view?.next ?? data['hydra:view']?.['hydra:next'] ?? null
    };
}
