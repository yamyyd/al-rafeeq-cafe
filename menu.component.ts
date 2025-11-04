import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

type Category = 'all' | 'beverages' | 'food';

interface MenuItem {
  name: string;
  category: 'beverages' | 'food';
  price: string;
  description: string;
}

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class MenuComponent {
  activeCategory = signal<Category>('all');

  menuItems = signal<MenuItem[]>([
    { name: 'Fresh Milk Tea Small', category: 'beverages', price: '3.00', description: 'Our classic, perfectly sweetened milk tea.' },
    { name: 'Fresh Milk Tea Medium', category: 'beverages', price: '4.00', description: 'A larger size of our signature classic milk tea.' },
    { name: 'Fresh Milk Tea Large', category: 'beverages', price: '5.00', description: 'The ultimate serving of our freshly brewed milk tea.' },
    { name: 'Fresh Milk Medium', category: 'beverages', price: '3.00', description: 'Simple, fresh, and wholesome milk.' },
    { name: 'Coffee Medium', category: 'beverages', price: '4.00', description: 'A rich and aromatic cup of freshly brewed coffee.' },
    { name: 'Water', category: 'beverages', price: '1.00', description: 'Chilled and refreshing bottled water.' },
    { name: 'Soft Drinks', category: 'beverages', price: '2.00', description: 'Assorted selection of popular soft drinks.' },
    { name: 'Egg / Veg Sandwich', category: 'food', price: '5.00', description: 'Your choice of egg or mixed vegetables in fresh bread.' },
    { name: 'Tuna Plate', category: 'food', price: '8.00', description: 'A healthy portion of tuna served with sides.' },
    { name: 'Baked Beans Plate', category: 'food', price: '6.00', description: 'Warm and hearty baked beans, a perfect comfort food.' },
    { name: 'Foul Plate', category: 'food', price: '6.00', description: 'A traditional and flavorful fava bean stew.' },
    { name: 'Egg Burji', category: 'food', price: '7.00', description: 'Spiced scrambled eggs, packed with flavor.' },
  ]);

  filteredMenu = computed(() => {
    const category = this.activeCategory();
    if (category === 'all') {
      return this.menuItems();
    }
    return this.menuItems().filter(item => item.category === category);
  });

  get foodItems() {
    return this.menuItems().filter(item => item.category === 'food');
  }

  get beverageItems() {
    return this.menuItems().filter(item => item.category === 'beverages');
  }

  setCategory(category: Category) {
    this.activeCategory.set(category);
  }
}
