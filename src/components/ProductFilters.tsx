import type { Category } from "../api";

interface Props {
    categories: Category[];
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
    sort: string;
    setSort: (value: string) => void;
    count: number;
}

export default function ProductFilters({ categories, selectedCategory, setSelectedCategory, sort, setSort, count }: Props) {
    return (
        <div className="filters">
            <select aria-label="Category" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map(category => (
                    <option key={category['@id']} value={category['@id']}>{category.name}</option>
                ))}
            </select>
            <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Default</option>
                <option value="asc">Price: low to high</option>
                <option value="desc">Price: high to low</option>
            </select>
            <p>{count} products</p>
        </div>
    );
}