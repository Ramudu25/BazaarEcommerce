// Import your existing database connection 
// Adjust the path to your db.js file if necessary
const db = require("./db"); 

const runMigrations = async () => {
  console.log("Starting database migrations...");

  // Array of table creation queries in the correct order (Parents before Children)
  const migrationQueries = [
    // 1. Users Table
    `CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE,
        password VARCHAR(255) NULL,
        profile_image VARCHAR(255) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    // 2. Categories Table
    `CREATE TABLE IF NOT EXISTS categories (
        category_id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL
    )`,

    // 3. Products Table
    `CREATE TABLE IF NOT EXISTS products (
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        category_id INT,
        product_name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image_url VARCHAR(255) NULL,
        is_top_deal BOOLEAN DEFAULT FALSE,
        FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL
    )`,

    // 4. Appliance Deals Table
    `CREATE TABLE IF NOT EXISTS appliance_deals (
        deal_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT NULL, 
        category_id INT NULL,
        deal_description VARCHAR(255) NOT NULL,
        deal_price DECIMAL(10, 2) NOT NULL,
        image_url VARCHAR(255) NULL,
        FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL
    )`,

    // 5. Home Deals Table
    `CREATE TABLE IF NOT EXISTS home_deals (
        deal_id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image_url VARCHAR(255) NULL
    )`,

    // 6. Top Deals Table
    `CREATE TABLE IF NOT EXISTS topdeals (
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        product_name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image_url VARCHAR(255) NULL
    )`,

    // 7. Reviews Table
    `CREATE TABLE IF NOT EXISTS reviews (
        review_id INT AUTO_INCREMENT PRIMARY KEY,
        table_name VARCHAR(50) NOT NULL,
        product_id INT NOT NULL,
        rating INT CHECK (rating >= 1 AND rating <= 5),
        comment TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,

    // 8. Cart Table (Includes composite unique key to prevent duplicates)
    `CREATE TABLE IF NOT EXISTS cart (
        cart_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        table_name VARCHAR(50) NOT NULL,
        product_id INT NOT NULL,
        quantity INT DEFAULT 1,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        UNIQUE KEY unique_cart_item (user_id, table_name, product_id)
    )`
  ];

  try {
    for (let i = 0; i < migrationQueries.length; i++) {
      // Execute each query sequentially
      await db.query(migrationQueries[i]);
      console.log(`✅ Query ${i + 1} executed successfully (Table created or already exists).`);
    }
    
    console.log("🎉 All migrations completed successfully!");
    process.exit(0); // Exit the script gracefully

  } catch (error) {
    console.error("❌ Error during migration:", error.message);
    process.exit(1); // Exit with failure code
  }
};

// Run the function
runMigrations();