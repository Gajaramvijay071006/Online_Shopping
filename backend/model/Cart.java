package model;

/**
 * Cart model class - represents an item in the user's shopping cart.
 */
public class Cart {

    private int cartId;
    private int userId;
    private int productId;
    private int quantity;
    private Product product; // Product details for display

    public Cart() {
    }

    public Cart(int cartId, int userId, int productId, int quantity) {
        this.cartId = cartId;
        this.userId = userId;
        this.productId = productId;
        this.quantity = quantity;
    }

    public Cart(int userId, int productId, int quantity) {
        this.userId = userId;
        this.productId = productId;
        this.quantity = quantity;
    }

    public int getCartId() {
        return cartId;
    }

    public void setCartId(int cartId) {
        this.cartId = cartId;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public int getProductId() {
        return productId;
    }

    public void setProductId(int productId) {
        this.productId = productId;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    /** Calculate subtotal for this cart item */
    public double getSubtotal() {
        if (product != null) {
            return product.getPrice() * quantity;
        }
        return 0;
    }

    @Override
    public String toString() {
        if (product != null) {
            return String.format("%s x %d = Rs.%.2f",
                    product.getProductName(), quantity, getSubtotal());
        }
        return "Cart item: productId=" + productId + ", qty=" + quantity;
    }
}
