import database.DBConnection;
import model.Cart;
import model.Order;
import model.Product;
import model.User;
import service.ShoppingService;

import java.util.List;
import java.util.Scanner;

/**
 * Main class - Console-based menu to test the Online Shopping Management System.
 * Run this class directly from main() method.
 */
public class Main {

    private static final ShoppingService service = new ShoppingService();
    private static final Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {
        System.out.println("========================================");
        System.out.println("  Online Shopping Management System  ");
        System.out.println("========================================");

        // Test database connection on startup
        if (!DBConnection.testConnection()) {
            System.out.println("\nCould not connect to MySQL database.");
            System.out.println("Please check DBConnection.java settings and run schema.sql.");
            System.out.println("Exiting...");
            return;
        }

        boolean running = true;
        while (running) {
            printMainMenu();
            int choice = readInt("Enter your choice: ");

            switch (choice) {
                case 1 -> registerUser();
                case 2 -> login();
                case 3 -> viewProducts();
                case 4 -> addProductToCart();
                case 5 -> placeOrder();
                case 6 -> adminOperations();
                case 7 -> {
                    running = false;
                    DBConnection.closeConnection();
                    System.out.println("Thank you for using Online Shopping System!");
                }
                default -> System.out.println("Invalid choice. Please try again.");
            }
        }
        scanner.close();
    }

    /** Display main menu */
    private static void printMainMenu() {
        System.out.println("\n---------- MAIN MENU ----------");
        if (service.isLoggedIn()) {
            System.out.println("Logged in as: " + service.getCurrentUser().getName() +
                    " (" + service.getCurrentUser().getRole() + ")");
        } else {
            System.out.println("Status: Not logged in");
        }
        System.out.println("1. Register User");
        System.out.println("2. Login");
        System.out.println("3. View Products");
        System.out.println("4. Add Product to Cart");
        System.out.println("5. Place Order");
        System.out.println("6. Admin Operations");
        System.out.println("7. Exit");
        System.out.println("-------------------------------");
    }

    // ==================== 1. REGISTER USER ====================

    private static void registerUser() {
        System.out.println("\n--- User Registration ---");
        System.out.print("Name: ");
        String name = scanner.nextLine().trim();
        System.out.print("Email: ");
        String email = scanner.nextLine().trim();
        System.out.print("Password: ");
        String password = scanner.nextLine().trim();
        System.out.print("Phone: ");
        String phone = scanner.nextLine().trim();
        System.out.print("Address: ");
        String address = scanner.nextLine().trim();

        if (name.isEmpty() || email.isEmpty() || password.isEmpty()) {
            System.out.println("Name, email, and password are required!");
            return;
        }

        if (service.registerUser(name, email, password, phone, address)) {
            System.out.println("Registration successful! Please login.");
        } else {
            System.out.println("Registration failed.");
        }
    }

    // ==================== 2. LOGIN ====================

    private static void login() {
        System.out.println("\n--- Login ---");
        System.out.print("Email: ");
        String email = scanner.nextLine().trim();
        System.out.print("Password: ");
        String password = scanner.nextLine().trim();

        User user = service.login(email, password);
        if (user != null) {
            System.out.println("Welcome, " + user.getName() + "! (" + user.getRole() + ")");
        } else {
            System.out.println("Invalid email or password.");
        }
    }

    // ==================== 3. VIEW PRODUCTS ====================

    private static void viewProducts() {
        System.out.println("\n--- View Products ---");
        System.out.println("1. All Products");
        System.out.println("2. Search Products");
        System.out.println("3. Filter by Category");
        int subChoice = readInt("Choice: ");

        List<Product> products;
        switch (subChoice) {
            case 2 -> {
                System.out.print("Enter search keyword: ");
                String keyword = scanner.nextLine().trim();
                products = service.searchProducts(keyword);
            }
            case 3 -> {
                List<String[]> categories = service.getAllCategories();
                System.out.println("Categories:");
                for (String[] cat : categories) {
                    System.out.println("  " + cat[0] + ". " + cat[1]);
                }
                int catId = readInt("Enter category ID: ");
                products = service.getProductsByCategory(catId);
            }
            default -> products = service.getAllProducts();
        }

        if (products.isEmpty()) {
            System.out.println("No products found.");
            return;
        }

        System.out.println("\n--- Product List ---");
        for (Product p : products) {
            System.out.println(p);
        }
    }

    // ==================== 4. ADD TO CART ====================

    private static void addProductToCart() {
        if (!service.isLoggedIn()) {
            System.out.println("Please login first!");
            return;
        }

        System.out.println("\n--- Add to Cart ---");
        int productId = readInt("Enter Product ID: ");
        int quantity = readInt("Enter Quantity: ");

        if (quantity <= 0) {
            System.out.println("Quantity must be greater than 0.");
            return;
        }

        if (service.addToCart(productId, quantity)) {
            System.out.println("Product added to cart!");
            System.out.printf("Cart Total: Rs.%.2f%n", service.getCartTotal());

            // Show cart contents
            System.out.println("\nYour Cart:");
            for (Cart item : service.getCartItems()) {
                System.out.println("  " + item);
            }
        } else {
            System.out.println("Failed to add product to cart.");
        }
    }

    // ==================== 5. PLACE ORDER ====================

    private static void placeOrder() {
        if (!service.isLoggedIn()) {
            System.out.println("Please login first!");
            return;
        }

        List<Cart> cartItems = service.getCartItems();
        if (cartItems.isEmpty()) {
            System.out.println("Your cart is empty!");
            return;
        }

        System.out.println("\n--- Place Order ---");
        System.out.println("Cart Items:");
        for (Cart item : cartItems) {
            System.out.println("  " + item);
        }
        System.out.printf("Total: Rs.%.2f%n", service.getCartTotal());

        System.out.println("\nPayment Methods:");
        System.out.println("1. Credit Card");
        System.out.println("2. Debit Card");
        System.out.println("3. UPI");
        System.out.println("4. Cash on Delivery");
        int payChoice = readInt("Select payment method: ");

        String paymentMethod = switch (payChoice) {
            case 1 -> "credit_card";
            case 2 -> "debit_card";
            case 3 -> "upi";
            default -> "cash_on_delivery";
        };

        int orderId = service.placeOrder(paymentMethod);
        if (orderId > 0) {
            System.out.println("Order placed successfully! Order ID: " + orderId);
        } else {
            System.out.println("Failed to place order.");
        }
    }

    // ==================== 6. ADMIN OPERATIONS ====================

    private static void adminOperations() {
        if (!service.isLoggedIn()) {
            System.out.println("Please login as admin first!");
            System.out.println("Default admin: admin@shop.com / admin123");
            return;
        }
        if (!service.isAdmin()) {
            System.out.println("Access denied. Admin privileges required.");
            return;
        }

        boolean adminMenu = true;
        while (adminMenu) {
            System.out.println("\n--- Admin Panel ---");
            System.out.println("1. Add Product");
            System.out.println("2. Update Product");
            System.out.println("3. Delete Product");
            System.out.println("4. View All Users");
            System.out.println("5. View All Orders");
            System.out.println("6. Update Order Status");
            System.out.println("7. Logout");
            System.out.println("8. Back to Main Menu");
            int choice = readInt("Choice: ");

            switch (choice) {
                case 1 -> adminAddProduct();
                case 2 -> adminUpdateProduct();
                case 3 -> adminDeleteProduct();
                case 4 -> adminViewUsers();
                case 5 -> adminViewOrders();
                case 6 -> adminUpdateOrderStatus();
                case 7 -> service.logout();
                case 8 -> adminMenu = false;
                default -> System.out.println("Invalid choice.");
            }
        }
    }

    private static void adminAddProduct() {
        System.out.println("\n--- Add Product ---");
        List<String[]> categories = service.getAllCategories();
        for (String[] cat : categories) {
            System.out.println("  " + cat[0] + ". " + cat[1]);
        }

        System.out.print("Product Name: ");
        String name = scanner.nextLine().trim();
        int categoryId = readInt("Category ID: ");
        System.out.print("Description: ");
        String desc = scanner.nextLine().trim();
        double price = readDouble("Price: ");
        int stock = readInt("Stock: ");

        Product product = new Product(name, categoryId, desc, price, stock);
        if (service.addProduct(product)) {
            System.out.println("Product added successfully!");
        } else {
            System.out.println("Failed to add product.");
        }
    }

    private static void adminUpdateProduct() {
        int productId = readInt("Enter Product ID to update: ");
        Product product = service.getProductById(productId);
        if (product == null) {
            System.out.println("Product not found.");
            return;
        }

        System.out.println("Current: " + product);
        System.out.print("New Name (Enter to keep): ");
        String name = scanner.nextLine().trim();
        if (!name.isEmpty()) product.setProductName(name);

        System.out.print("New Price (0 to keep): ");
        double price = readDouble("");
        if (price > 0) product.setPrice(price);

        System.out.print("New Stock (-1 to keep): ");
        int stock = readInt("");
        if (stock >= 0) product.setStock(stock);

        if (service.updateProduct(product)) {
            System.out.println("Product updated!");
        } else {
            System.out.println("Update failed.");
        }
    }

    private static void adminDeleteProduct() {
        int productId = readInt("Enter Product ID to delete: ");
        if (service.deleteProduct(productId)) {
            System.out.println("Product deleted.");
        } else {
            System.out.println("Delete failed.");
        }
    }

    private static void adminViewUsers() {
        System.out.println("\n--- All Users ---");
        for (User u : service.getAllUsers()) {
            System.out.printf("ID: %d | %s | %s | %s | %s%n",
                    u.getUserId(), u.getName(), u.getEmail(), u.getPhone(), u.getRole());
        }
    }

    private static void adminViewOrders() {
        System.out.println("\n--- All Orders ---");
        for (Order o : service.getAllOrders()) {
            System.out.println(o);
            System.out.println("  Customer: " + o.getCustomerName());
            for (Order.OrderItem item : o.getItems()) {
                System.out.println(item);
            }
        }
    }

    private static void adminUpdateOrderStatus() {
        int orderId = readInt("Enter Order ID: ");
        System.out.println("Statuses: pending, processing, shipped, delivered, cancelled");
        System.out.print("New Status: ");
        String status = scanner.nextLine().trim();

        if (service.updateOrderStatus(orderId, status)) {
            System.out.println("Order status updated!");
        } else {
            System.out.println("Update failed.");
        }
    }

    // ==================== HELPER METHODS ====================

    private static int readInt(String prompt) {
        System.out.print(prompt);
        while (!scanner.hasNextInt()) {
            scanner.next();
            System.out.print("Please enter a valid number: ");
        }
        int value = scanner.nextInt();
        scanner.nextLine(); // consume newline
        return value;
    }

    private static double readDouble(String prompt) {
        System.out.print(prompt);
        while (!scanner.hasNextDouble()) {
            scanner.next();
            System.out.print("Please enter a valid number: ");
        }
        double value = scanner.nextDouble();
        scanner.nextLine();
        return value;
    }
}
