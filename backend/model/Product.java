package model;

/**
 * Product model class - represents a product in the store.
 */
public class Product {

    private int productId;
    private String productName;
    private int categoryId;
    private String categoryName; // For display purposes (joined from categories table)
    private String description;
    private double price;
    private int stock;

    public Product() {
    }

    public Product(int productId, String productName, int categoryId,
                   String description, double price, int stock) {
        this.productId = productId;
        this.productName = productName;
        this.categoryId = categoryId;
        this.description = description;
        this.price = price;
        this.stock = stock;
    }

    public Product(String productName, int categoryId, String description,
                   double price, int stock) {
        this.productName = productName;
        this.categoryId = categoryId;
        this.description = description;
        this.price = price;
        this.stock = stock;
    }

    public int getProductId() {
        return productId;
    }

    public void setProductId(int productId) {
        this.productId = productId;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public int getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(int categoryId) {
        this.categoryId = categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getStock() {
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    @Override
    public String toString() {
        return String.format("ID: %d | %s | Rs.%.2f | Stock: %d | Category: %s",
                productId, productName, price, stock,
                categoryName != null ? categoryName : categoryId);
    }
}
