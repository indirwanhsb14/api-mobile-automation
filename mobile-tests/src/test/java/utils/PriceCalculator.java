package utils;

public class PriceCalculator {

    public static int calculateTotal(int productPrice, int shippingFee, int insuranceFee) {
        return productPrice + shippingFee + insuranceFee;
    }

    public static int calculateTotal(int productPrice, int quantity, int shippingFee, int insuranceFee) {
        return (productPrice * quantity) + shippingFee + insuranceFee;
    }
}
