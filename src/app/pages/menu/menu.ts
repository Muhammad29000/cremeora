
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Dessert {
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  label?: string;
}

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  categories = [
    'All Desserts',
    'Cakes',
    'Cheesecakes',
    'Cupcakes',
    'Pastries'
  ];

  activeCategory = 'All Desserts';

  desserts: Dessert[] = [
    {
      name: 'Chocolate Fudge Cake',
      category: 'Cakes',
      description: 'Rich chocolate layers with smooth ganache.',
      price: 'Rs. 2,500',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700',
      alt: 'Chocolate fudge cake',
      label: 'Bestseller'
    },
    {
      name: 'Classic Cheesecake',
      category: 'Cheesecakes',
      description: 'Silky cream cheese on a buttery crust.',
      price: 'Rs. 1,800',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700',
      alt: 'Classic cheesecake'
    },
    {
      name: 'Red Velvet Cake',
      category: 'Cakes',
      description: 'Soft red velvet with cream cheese frosting.',
      price: 'Rs. 2,200',
      image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=700',
      alt: 'Red velvet cake'
    },
    {
      name: 'Vanilla Cupcakes',
      category: 'Cupcakes',
      description: 'Light, fluffy and topped with vanilla cream.',
      price: 'Rs. 900',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=700',
      alt: 'Vanilla cupcakes'
    },
    {
      name: 'Classic Tiramisu',
      category: 'Pastries',
      description: 'Coffee-soaked layers with creamy mascarpone.',
      price: 'Rs. 1,400',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=700',
      alt: 'Classic tiramisu'
    },
    {
      name: 'Chocolate Brownies',
      category: 'Pastries',
      description: 'Fudgy chocolate brownies with a rich bite.',
      price: 'Rs. 750',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700',
      alt: 'Chocolate brownies'
    }
  ];

  get filteredDesserts(): Dessert[] {
    if (this.activeCategory === 'All Desserts') {
      return this.desserts;
    }

    return this.desserts.filter(
      dessert => dessert.category === this.activeCategory
    );
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }

  getWhatsAppLink(dessertName: string): string {
    const message = `Assalam-o-Alaikum! I want to order ${dessertName}. Please share the details.`;

    return `https://wa.me/923273729144?text=${encodeURIComponent(message)}`;
  }
}
