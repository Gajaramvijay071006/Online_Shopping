package service;

import dao.CartDAO;
import dao.OrderDAO;
import dao.ProductDAO;
import dao.UserDAO;
import model.Cart;
import model.Order;
import model.Order.OrderItem;
import model.Product;
import model.User;

import java.util.List;

/**
 * ShoppingService - Business logic layer (Service in MVC).
 * Maintains user session and coordinates DAO operations.
 */
public class ShoppingService {

    private final UserDAO userDAO;
    private final ProductDAO productDAO;
    private final CartDAO cartDAO;
    private final OrderDAO orderDAO;

    // Session: currently logged-in user (stored in Java object)
    private User currentUser;

    public ShoppingService() {
        this.userDAO = new UserDAO();
        this.productDAO = new ProductDAO();
        this.cartDAO = new CartDAO();
        this.orderDAO = new OrderDAO();
    }

    // ==================== SESSION MANAGEMENT ====================

    public User getCurrentUser() {
        return currentUser;
    }

    public boolean isLoggedIn() {
        return currentUser != null;
    }

    public boolean isAdmin() {
        return currentUser != null && "admin".equals(currentUser.getRole());
    }

    public void logout() {
        currentUser = null;
        System.out.println("Logged out successfully.");
    }

    // ==================== USER OPERATIONS ====================

    public boolean registerUser(String name, String email, String password,
                                String phone, String address) {
        if (userDAO.emailExists(email)) {
            System.out.println("Email already registered!");
            return false;
        }
        User user = new User(name, email, password, phone, address, "customer");
        return userDAO.registerUser(user);
    }

    public User login(String email, String password) {
        User user = userDAO.login(email, password);
        if (user != null) {
            currentUser = user;
        }
        return user;
    }

    public List<User> getAllUsers() {
        return userDAO.getAllUsers();
    }

    // ==================== PRODUCT OPERATIONS ====================

    public List<Product> getAllProducts() {
        return productDAO.getAllProducts();
    }

    public List<Product> searchProducts(String keyword) {
        return productDAO.searchProducts(keyword);
    }

    public List<Product> getProductsByCategory(int categoryId) {
        return productDAO.getProductsByCategory(categoryId);
    }

    public List<String[]> getAllCategories() {
        return productDAO.getAllCategories();
    }

    public Product getProductById(int productId) {
        return productDAO.getProductById(productId);
    }

    public boolean addProduct(Product product) {
        return productDAO.addProduct(product);
    }

    public boolean updateProduct(Product product) {
        return productDAO.updateProduct(product);
    }

    public boolean deleteProduct(int productId) {
        return productDAO.deleteProduct(productId);
    }

    // ==================== CART OPERATIONS ====================

    public boolean addToCart(int productId, int quantity) {
        if (!isLoggedIn()) {
            System.out.println("Please login first!");
            return false;
        }
        Product product = productDAO.getProductById(productId);
        if (product == null) {
            System.out.println("Product not found!");
            return false;
        }
        if (product.getStock() < quantity) {
            System.out.println("Insufficient stock! Available: " + product.getStock());
            return false;
        }
        return cartDAO.addToCart(currentUser.getUserId(), productId, quantity);
    }

    public List<Cart> getCartItems() {
        if (!isLoggedIn()) return List.of();
        return cartDAO.getCartByUserId(currentUser.getUserId());
    }

    public boolean updateCartQuantity(int cartId, int quantity) {
        return cartDAO.updateQuantity(cartId, quantity);
    }

    public boolean removeFromCart(int cartId) {
        return cartDAO.removeFromCart(cartId);
    }

    public double getCartTotal() {
        if (!isLoggedIn()) return 0;
        return cartDAO.getCartTotal(currentUser.getUserId());
    }

    // ==================== ORDER OPERATIONS ====================

    public int placeOrder(String paymentMethod) {
        if (!isLoggedIn()) {
            System.out.println("Please login first!");
            return -1;
        }

        List<Cart> cartItems = getCartItems();
        if (cartItems.isEmpty()) {
            System.out.println("Cart is empty!");
            return -1;
        }

        // Build order from cart
        Order order = new Order();
        order.setUserId(currentUser.getUserId());
        order.setStatus("pending");

        double total = 0;
        for (Cart item : cartItems) {
            OrderItem orderItem = new OrderItem(
                    item.getProductId(),
                    item.getQuantity(),
                    item.getProduct().getPrice()
            );
            order.addItem(orderItem);
            total += item.getSubtotal();

            // Update stock
            if (!productDAO.updateStock(item.getProductId(), item.getQuantity())) {
                System.out.println("Failed to update stock for: " +
                        item.getProduct().getProductName());
                return -1;
            }
        }
        order.setTotalAmount(total);

        int orderId = orderDAO.placeOrder(order, paymentMethod);
        if (orderId > 0) {
            cartDAO.clearCart(currentUser.getUserId());
        }
        return orderId;
    }

    public List<Order> getUserOrders() {
        if (!isLoggedIn()) return List.of();
        return orderDAO.getOrdersByUserId(currentUser.getUserId());
    }

    public List<Order> getAllOrders() {
        return orderDAO.getAllOrders();
    }

    public boolean updateOrderStatus(int orderId, String status) {
        return orderDAO.updateOrderStatus(orderId, status);
    }
}
