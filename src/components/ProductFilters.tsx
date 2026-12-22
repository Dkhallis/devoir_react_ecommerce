import type { Category } from "../api";

interface Props {
    categories: Category[];
    selectedCategory: string;
    setSelectedCategory: (value: string) => void;
}

export default function ProductFilters({ categories, selectedCategory, setSelectedCategory }: Props) {
    return (
        <div>
            <select aria-label="Category" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                ))}
            </select>
        </div>
    );
}