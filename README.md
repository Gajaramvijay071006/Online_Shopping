# Online Shopping Management System

A complete full-stack shopping application built with **HTML, CSS, JavaScript, Java (Core JDBC), and MySQL** — no Tomcat, Servlets, JSP, or Spring Boot.

## Project Structure

```
Online_Shopping/
|
|-- frontend/
|    |-- index.html          # Home page with featured products & categories
|    |-- login.html           # User login form
|    |-- register.html        # User registration form
|    |-- products.html        # Product browsing, search & filter
|    |-- cart.html            # Shopping cart management
|    |-- orders.html          # Order history
|    |-- admin.html           # Admin panel
|    |
|    |-- css/
|    |     style.css          # Responsive stylesheet
|    |
|    |-- js/
|          script.js          # Form validation, cart, search logic
|
|-- backend/
|    |-- model/
|    |     User.java          # User entity
|    |     Product.java       # Product entity
|    |     Cart.java          # Cart entity
|    |     Order.java         # Order entity with OrderItem
|    |     Payment.java       # Payment entity
|    |
|    |-- dao/
|    |     UserDAO.java       # User CRUD (PreparedStatement)
|    |     ProductDAO.java    # Product CRUD
|    |     CartDAO.java       # Cart operations
|    |     OrderDAO.java      # Order & payment operations
|    |
|    |-- database/
|    |     DBConnection.java  # JDBC MySQL connection
|    |
|    |-- service/
|    |     ShoppingService.java  # Business logic & session management
|    |
|    |-- Main.java            # Console menu application
|
|-- database/
|     schema.sql              # MySQL database schema + sample data
|
|-- lib/
|     mysql-connector-j-*.jar # MySQL JDBC driver (download separately)
|
|-- compile.bat               # Windows compile script
|-- run.bat                   # Windows run script
|-- README.md
```

## Architecture (MVC)

| Layer | Components | Responsibility |
|-------|-----------|----------------|
| **Model** | User, Product, Cart, Order, Payment | Data entities with encapsulation |
| **View** | HTML/CSS/JS frontend + Console output | User interface |
| **Controller** | ShoppingService + Main.java | Business logic & flow control |
| **DAO** | UserDAO, ProductDAO, CartDAO, OrderDAO | Database access via JDBC |

---

## Prerequisites

1. **Java JDK 11+** — [Download](https://adoptium.net/)
2. **MySQL Server 8.0+** — [Download](https://dev.mysql.com/downloads/mysql/)
3. **MySQL JDBC Driver** — [Download mysql-connector-j](https://dev.mysql.com/downloads/connector/j/)

---

## Step 1: Set Up MySQL Database

### 1.1 Start MySQL Server

Open MySQL Command Line Client or MySQL Workbench and ensure MySQL is running.

### 1.2 Run the Schema Script

**Option A — MySQL Command Line:**
```bash
mysql -u root -p < database/schema.sql
```

**Option B — MySQL Workbench:**
1. Open MySQL Workbench and connect to your server
2. File → Open SQL Script → select `database/schema.sql`
3. Click the Execute (⚡) button

This creates:
- Database: `online_shopping_db`
- Tables: users, categories, products, cart, orders, order_items, payments
- Sample data including admin and customer accounts

### 1.3 Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@shop.com | admin123 |
| Customer | john@email.com | customer123 |

---

## Step 2: Connect MySQL with Java

### 2.1 Download MySQL JDBC Driver

1. Go to https://dev.mysql.com/downloads/connector/j/
2. Download **Platform Independent** → `mysql-connector-j-8.x.x.jar`
3. Create a `lib` folder in the project root
4. Place the JAR file inside: `Online_Shopping/lib/mysql-connector-j-8.x.x.jar`

### 2.2 Configure Database Connection

Open `backend/database/DBConnection.java` and update these values:

```java
private static final String URL =
    "jdbc:mysql://localhost:3306/online_shopping_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
private static final String USER = "root";        // Your MySQL username
private static final String PASSWORD = "root";    // Your MySQL password
```

| Setting | Description |
|---------|-------------|
| `localhost:3306` | MySQL host and port (default port is 3306) |
| `online_shopping_db` | Database name from schema.sql |
| `USER` | Your MySQL username (usually `root`) |
| `PASSWORD` | Your MySQL password |

### 2.3 How JDBC Connection Works

```
Main.java → ShoppingService → DAO classes → DBConnection.getConnection() → MySQL
```

1. `DBConnection.java` loads the MySQL JDBC driver (`com.mysql.cj.jdbc.Driver`)
2. Creates a connection using `DriverManager.getConnection(URL, USER, PASSWORD)`
3. DAO classes use `PreparedStatement` for safe SQL queries
4. Connection is reused and closed when the application exits

---

## Step 3: Run the Java Backend (Console)

### 3.1 Using Batch Scripts (Windows)

```bash
# From project root folder
compile.bat
run.bat
```

### 3.2 Manual Compile & Run

```bash
# Navigate to backend folder
cd backend

# Compile all Java files (adjust JAR filename to match yours)
javac -cp ".;../lib/mysql-connector-j-8.3.0.jar" -d bin model/*.java database/*.java dao/*.java service/*.java Main.java

# Run the application
java -cp "bin;../lib/mysql-connector-j-8.3.0.jar" Main
```

### 3.3 Console Menu Options

```
1. Register User       - Create new customer account
2. Login               - Authenticate user (session stored in Java object)
3. View Products       - Browse, search, or filter by category
4. Add Product to Cart - Add items to shopping cart
5. Place Order         - Checkout with payment method selection
6. Admin Operations    - Product/user/order management (admin only)
7. Exit                - Close application and database connection
```

---

## Step 4: Run the Frontend in Cursor

The frontend is a static HTML/CSS/JS application that uses **localStorage** for data persistence (mirrors the MySQL schema for UI demonstration).

### Option A: Open Directly in Browser

1. Navigate to the `frontend` folder
2. Double-click `index.html` to open in your browser

### Option B: Live Server in Cursor (Recommended)

1. Open the `frontend` folder in Cursor
2. Install the **Live Server** extension (if not installed)
3. Right-click `index.html` → **Open with Live Server**
4. Browser opens at `http://127.0.0.1:5500/index.html`

### Option C: Python HTTP Server

```bash
cd frontend
python -m http.server 8080
```
Then open http://localhost:8080 in your browser.

### Frontend Features

| Page | Features |
|------|----------|
| index.html | Hero section, category cards, featured products |
| login.html | Email/password validation, session management |
| register.html | Form validation (name, email, password, phone) |
| products.html | Product cards, search, category filter, add to cart |
| cart.html | Quantity update, remove items, total calculation, checkout |
| orders.html | Order history with status badges |
| admin.html | Add/delete products, view users, update order status |

---

## Step 5: Run in Cursor — Complete Workflow

1. **Open project in Cursor:**
   ```
   File → Open Folder → select Online_Shopping
   ```

2. **Set up MySQL:**
   - Run `database/schema.sql` in MySQL Workbench
   - Update credentials in `backend/database/DBConnection.java`

3. **Download JDBC driver:**
   - Place `mysql-connector-j-*.jar` in the `lib/` folder

4. **Run Java backend:**
   - Open Cursor terminal (`` Ctrl+` ``)
   - Run `compile.bat` then `run.bat`
   - Test all console menu options

5. **Run frontend:**
   - Open `frontend/index.html` with Live Server
   - Login with demo credentials and test all pages

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `MySQL JDBC Driver not found` | Download JAR and place in `lib/` folder. Check classpath in compile/run commands |
| `Access denied for user 'root'` | Update USER and PASSWORD in DBConnection.java |
| `Communications link failure` | Ensure MySQL Server is running (`services.msc` → MySQL) |
| `Unknown database` | Run `database/schema.sql` first |
| `Public Key Retrieval is not allowed` | Already handled in URL with `allowPublicKeyRetrieval=true` |
| Java compile errors | Ensure JDK 11+ is installed: `java -version` |

---

## Technology Summary

| Technology | Usage |
|-----------|-------|
| HTML5 | Page structure |
| CSS3 | Responsive design, flexbox, grid |
| JavaScript | Validation, search, cart, localStorage |
| Java (Core) | Backend logic, console application |
| JDBC | MySQL database connectivity |
| MySQL | Data persistence |
| MVC Pattern | Separation of concerns |

**Not used (as required):** Tomcat, Servlets, JSP, Spring Boot, React, Angular, or any external Java framework.
