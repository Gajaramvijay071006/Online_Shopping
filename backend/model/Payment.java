package model;

/**
 * Payment model class - represents a payment for an order.
 */
public class Payment {

    private int paymentId;
    private int orderId;
    private String paymentMethod;
    private String paymentStatus;

    public Payment() {
    }

    public Payment(int orderId, String paymentMethod, String paymentStatus) {
        this.orderId = orderId;
        this.paymentMethod = paymentMethod;
        this.paymentStatus = paymentStatus;
    }

    public int getPaymentId() {
        return paymentId;
    }

    public void setPaymentId(int paymentId) {
        this.paymentId = paymentId;
    }

    public int getOrderId() {
        return orderId;
    }

    public void setOrderId(int orderId) {
        this.orderId = orderId;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    @Override
    public String toString() {
        return String.format("Payment #%d | Order: %d | Method: %s | Status: %s",
                paymentId, orderId, paymentMethod, paymentStatus);
    }
}
