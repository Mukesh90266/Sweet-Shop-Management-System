const bcrypt = require('bcryptjs');
const { pool } = require('./connection');

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const adminResult = await pool.query('SELECT id FROM users WHERE email = $1', ['admin@sweetshop.com']);
    if (adminResult.rows.length === 0) {
      await pool.query(`
        INSERT INTO users (email, password, name, role)
        VALUES ($1, $2, $3, $4)
      `, ['admin@sweetshop.com', adminPassword, 'Admin User', 'ADMIN']);
    }

    // Create regular user
    const userPassword = await bcrypt.hash('user123', 10);
    const userResult = await pool.query('SELECT id FROM users WHERE email = $1', ['user@sweetshop.com']);
    if (userResult.rows.length === 0) {
      await pool.query(`
        INSERT INTO users (email, password, name, role)
        VALUES ($1, $2, $3, $4)
      `, ['user@sweetshop.com', userPassword, 'Regular User', 'USER']);
    }

    console.log('👥 Created users');

    // Create sample sweets
    const sweets = [
      // Chocolates
      {
        name: 'Dark Chocolate Truffle',
        category: 'Chocolate',
        price: 3.50,
        quantity: 100,
        description: 'Rich Belgian dark chocolate truffle with cocoa powder dusting',
        image_url: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
      },
      {
        name: 'Milk Chocolate Hearts',
        category: 'Chocolate',
        price: 2.25,
        quantity: 150,
        description: 'Creamy milk chocolate shaped like hearts, perfect for gifts',
        image_url: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
      },
      {
        name: 'White Chocolate Raspberry',
        category: 'Chocolate',
        price: 4.00,
        quantity: 80,
        description: 'Premium white chocolate with real raspberry pieces',
        image_url: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=400&fit=crop',
      },
      
      // Gummies
      {
        name: 'Rainbow Gummy Bears',
        category: 'Gummy',
        price: 1.75,
        quantity: 200,
        description: 'Colorful fruit-flavored gummy bears in assorted flavors',
        image_url: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&h=400&fit=crop',
      },
      {
        name: 'Sour Gummy Worms',
        category: 'Gummy',
        price: 2.00,
        quantity: 180,
        description: 'Tangy sour gummy worms with a sweet center',
        image_url: 'https://images.unsplash.com/photo-1587736797834-4dd1b0f6b3b6?w=400&h=400&fit=crop',
      },
      {
        name: 'Strawberry Gummy Hearts',
        category: 'Gummy',
        price: 1.50,
        quantity: 220,
        description: 'Sweet strawberry-flavored gummy hearts',
        image_url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop',
      },
      
      // Traditional Indian Sweets
      {
        name: 'Rasgulla',
        category: 'Traditional',
        price: 2.00,
        quantity: 100,
        description: 'Spongy cottage cheese balls in light sugar syrup',
        image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop&crop=center',
      },
      {
        name: 'Kaju Katli',
        category: 'Traditional',
        price: 5.00,
        quantity: 60,
        description: 'Premium cashew fudge with silver leaf decoration',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      },
      {
        name: 'Jalebi',
        category: 'Traditional',
        price: 1.80,
        quantity: 140,
        description: 'Crispy spiral-shaped sweet soaked in saffron syrup',
        image_url: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&h=400&fit=crop',
      },
      {
        name: 'Laddu',
        category: 'Traditional',
        price: 2.25,
        quantity: 150,
        description: 'Round sweet balls made with gram flour and ghee',
        image_url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=400&fit=crop&crop=center',
      },
      {
        name: 'Barfi',
        category: 'Traditional',
        price: 3.50,
        quantity: 80,
        description: 'Dense milk-based sweet with pistachios and almonds',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      },
      {
        name: 'Sandesh',
        category: 'Traditional',
        price: 2.75,
        quantity: 90,
        description: 'Bengali sweet made from fresh cottage cheese',
        image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop',
      },
      {
        name: 'Mysore Pak',
        category: 'Traditional',
        price: 4.00,
        quantity: 70,
        description: 'Rich South Indian sweet made with ghee and gram flour',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      },
      {
        name: 'Ras Malai',
        category: 'Traditional',
        price: 3.25,
        quantity: 85,
        description: 'Soft paneer dumplings in sweetened milk with cardamom',
        image_url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop',
      },
      {
        name: 'Kheer',
        category: 'Traditional',
        price: 2.00,
        quantity: 110,
        description: 'Creamy rice pudding with nuts and saffron',
        image_url: 'https://images.unsplash.com/photo-1606471191009-63a0b5ba4e0f?w=400&h=400&fit=crop',
      },
      {
        name: 'Halwa',
        category: 'Traditional',
        price: 2.50,
        quantity: 95,
        description: 'Rich semolina dessert with ghee and dry fruits',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      },
      {
        name: 'Kulfi',
        category: 'Traditional',
        price: 1.75,
        quantity: 130,
        description: 'Traditional Indian ice cream with cardamom and pistachios',
        image_url: 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=400&fit=crop',
      },
      
      // Caramels & Toffees
      {
        name: 'Salted Caramel Squares',
        category: 'Caramel',
        price: 3.25,
        quantity: 90,
        description: 'Rich caramel squares with a hint of sea salt',
        image_url: 'https://images.unsplash.com/photo-1499195333224-3ce974eecb47?w=400&h=400&fit=crop',
      },
      {
        name: 'Butter Toffee',
        category: 'Toffee',
        price: 2.75,
        quantity: 110,
        description: 'Classic English butter toffee with almonds',
        image_url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop',
      },
      {
        name: 'Honey Caramel Drops',
        category: 'Caramel',
        price: 2.25,
        quantity: 160,
        description: 'Natural honey caramel drops with smooth texture',
        image_url: 'https://images.unsplash.com/photo-1587736797834-4dd1b0f6b3b6?w=400&h=400&fit=crop',
      },
      
      // Lollipops & Hard Candy
      {
        name: 'Rainbow Swirl Lollipops',
        category: 'Lollipop',
        price: 1.25,
        quantity: 250,
        description: 'Colorful swirl lollipops with mixed fruit flavors',
        image_url: 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?w=400&h=400&fit=crop',
      },
      {
        name: 'Cotton Candy Pops',
        category: 'Lollipop',
        price: 1.50,
        quantity: 200,
        description: 'Fluffy cotton candy on a stick in pink and blue',
        image_url: 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=400&fit=crop',
      },
      {
        name: 'Mint Hard Candy',
        category: 'Hard Candy',
        price: 1.00,
        quantity: 300,
        description: 'Refreshing peppermint hard candy for fresh breath',
        image_url: 'https://images.unsplash.com/photo-1499195333224-3ce974eecb47?w=400&h=400&fit=crop',
      },
      
      // Fudges
      {
        name: 'Chocolate Peanut Butter Fudge',
        category: 'Fudge',
        price: 4.50,
        quantity: 70,
        description: 'Rich chocolate fudge swirled with creamy peanut butter',
        image_url: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
      },
      {
        name: 'Vanilla Bean Fudge',
        category: 'Fudge',
        price: 3.75,
        quantity: 85,
        description: 'Creamy vanilla fudge made with real Madagascar vanilla beans',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      },
      {
        name: 'Maple Walnut Fudge',
        category: 'Fudge',
        price: 4.25,
        quantity: 65,
        description: 'Canadian maple fudge with crunchy walnut pieces',
        image_url: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
      },
      
      // Marshmallows
      {
        name: 'Gourmet Marshmallows',
        category: 'Marshmallow',
        price: 2.50,
        quantity: 130,
        description: 'Artisanal marshmallows in vanilla, strawberry, and chocolate',
        image_url: 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=400&fit=crop',
      },
      {
        name: 'Toasted Coconut Marshmallows',
        category: 'Marshmallow',
        price: 3.00,
        quantity: 95,
        description: 'Fluffy marshmallows rolled in toasted coconut flakes',
        image_url: 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?w=400&h=400&fit=crop',
      },

      // International Sweets
      {
        name: 'French Macarons',
        category: 'International',
        price: 4.50,
        quantity: 75,
        description: 'Delicate almond cookies with ganache filling',
        image_url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop',
      },
      {
        name: 'Turkish Delight',
        category: 'International',
        price: 3.75,
        quantity: 85,
        description: 'Rose-flavored gel cubes dusted with powdered sugar',
        image_url: 'https://images.unsplash.com/photo-1587736797834-4dd1b0f6b3b6?w=400&h=400&fit=crop',
      },
      {
        name: 'Italian Cannoli',
        category: 'International',
        price: 3.25,
        quantity: 60,
        description: 'Crispy shells filled with sweet ricotta cream',
        image_url: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
      },
      {
        name: 'Japanese Mochi',
        category: 'International',
        price: 2.75,
        quantity: 100,
        description: 'Soft rice cakes with sweet red bean filling',
        image_url: 'https://images.unsplash.com/photo-1520637836862-4d197d17c90a?w=400&h=400&fit=crop',
      },
      {
        name: 'Baklava',
        category: 'International',
        price: 4.25,
        quantity: 55,
        description: 'Layered pastry with nuts and honey syrup',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      },
      {
        name: 'Churros',
        category: 'International',
        price: 2.25,
        quantity: 120,
        description: 'Spanish fried dough sticks with cinnamon sugar',
        image_url: 'https://images.unsplash.com/photo-1587736797834-4dd1b0f6b3b6?w=400&h=400&fit=crop',
      },

      // Cookies & Biscuits
      {
        name: 'Chocolate Chip Cookies',
        category: 'Cookies',
        price: 1.50,
        quantity: 200,
        description: 'Classic homemade cookies with chocolate chips',
        image_url: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop',
      },
      {
        name: 'Oreo Cookies',
        category: 'Cookies',
        price: 1.25,
        quantity: 180,
        description: 'Chocolate sandwich cookies with cream filling',
        image_url: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
      },
      {
        name: 'Shortbread Cookies',
        category: 'Cookies',
        price: 2.00,
        quantity: 150,
        description: 'Buttery Scottish cookies with a crumbly texture',
        image_url: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop',
      },

      // Cakes & Pastries
      {
        name: 'Red Velvet Cupcake',
        category: 'Cakes',
        price: 3.50,
        quantity: 90,
        description: 'Moist red velvet cake with cream cheese frosting',
        image_url: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
      },
      {
        name: 'Chocolate Brownie',
        category: 'Cakes',
        price: 2.75,
        quantity: 110,
        description: 'Fudgy chocolate brownies with walnuts',
        image_url: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop',
      },
      {
        name: 'Cheesecake Slice',
        category: 'Cakes',
        price: 4.75,
        quantity: 45,
        description: 'Creamy New York style cheesecake with berry topping',
        image_url: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=400&fit=crop',
      }
    ];

    console.log('🍭 Creating sample sweets...');
    
    for (const sweet of sweets) {
      const existingSweet = await pool.query('SELECT id FROM sweets WHERE name = $1', [sweet.name]);
      if (existingSweet.rows.length === 0) {
        await pool.query(`
          INSERT INTO sweets (name, category, price, quantity, description, image_url)
          VALUES ($1, $2, $3, $4, $5, $6)
        `, [sweet.name, sweet.category, sweet.price, sweet.quantity, sweet.description, sweet.image_url]);
      }
    }

    console.log(`✅ Created ${sweets.length} sample sweets`);
    console.log('🎉 Database seed completed successfully!');
  } catch (error) {
    console.error('❌ Error during seed:', error);
    throw error;
  }
}

// Run seed if called directly
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('🎉 Seed completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seed failed:', error);
      process.exit(1);
    });
}

module.exports = { seedDatabase };