import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

type Category = 'Tout' | 'Maison' | 'Mode' | 'Tech' | 'Bien-être';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface Product {
  id: number;
  name: string;
  category: Exclude<Category, 'Tout'>;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  tone: string;
}

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly categories: readonly Category[] = [
    'Tout',
    'Maison',
    'Mode',
    'Tech',
    'Bien-être',
  ];

  protected readonly products: readonly Product[] = [
    {
      id: 1,
      name: 'Lampe nomade Alba',
      category: 'Maison',
      price: 89,
      oldPrice: 112,
      rating: 4.9,
      reviews: 128,
      badge: 'Coup de cœur',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
      tone: 'sand',
    },
    {
      id: 2,
      name: 'Sac Studio en cuir',
      category: 'Mode',
      price: 149,
      rating: 4.8,
      reviews: 86,
      badge: 'Nouveau',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
      tone: 'clay',
    },
    {
      id: 3,
      name: 'Casque Sora sans fil',
      category: 'Tech',
      price: 179,
      oldPrice: 210,
      rating: 4.7,
      reviews: 204,
      badge: '-15%',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
      tone: 'sky',
    },
    {
      id: 4,
      name: 'Rituel essentiel',
      category: 'Bien-être',
      price: 54,
      rating: 4.9,
      reviews: 61,
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85',
      tone: 'sage',
    },
    {
      id: 5,
      name: 'Vase Forma céramique',
      category: 'Maison',
      price: 68,
      rating: 4.6,
      reviews: 43,
      image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=85',
      tone: 'lavender',
    },
    {
      id: 6,
      name: 'Chemise lin Sienne',
      category: 'Mode',
      price: 95,
      rating: 4.8,
      reviews: 72,
      image: 'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=85',
      tone: 'butter',
    },
  ];

  protected readonly activeCategory = signal<Category>('Tout');
  protected readonly searchTerm = signal('');
  protected readonly sortOption = signal<SortOption>('featured');
  protected readonly cartCount = signal(2);
  protected readonly favoriteIds = signal<ReadonlySet<number>>(new Set([2]));
  protected readonly showSearch = signal(false);
  protected readonly addedProductId = signal<number | null>(null);

  protected readonly filteredProducts = computed(() => {
    const category = this.activeCategory();
    const query = this.searchTerm().trim().toLowerCase();
    const sortedProducts = this.products.filter((product) => {
      const matchesCategory = category === 'Tout' || product.category === category;
      const matchesSearch = !query || product.name.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    return [...sortedProducts].sort((first, second) => {
      if (this.sortOption() === 'price-asc') return first.price - second.price;
      if (this.sortOption() === 'price-desc') return second.price - first.price;
      return first.id - second.id;
    });
  });

  protected selectCategory(category: Category): void {
    this.activeCategory.set(category);
  }

  protected updateSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  protected updateSort(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.sortOption.set(select.value as SortOption);
  }

  protected toggleFavorite(productId: number): void {
    this.favoriteIds.update((favorites) => {
      const nextFavorites = new Set(favorites);
      nextFavorites.has(productId) ? nextFavorites.delete(productId) : nextFavorites.add(productId);
      return nextFavorites;
    });
  }

  protected isFavorite(productId: number): boolean {
    return this.favoriteIds().has(productId);
  }

  protected addToCart(productId: number): void {
    this.cartCount.update((count) => count + 1);
    this.addedProductId.set(productId);
    window.setTimeout(() => {
      if (this.addedProductId() === productId) this.addedProductId.set(null);
    }, 1600);
  }

  protected scrollToProducts(): void {
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  }
}
