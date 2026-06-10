package tests;

import base.BaseTest;
import org.testng.annotations.Test;
import pages.CartPage;
import pages.HomePage;
import pages.OrderSuccessPage;
import pages.PaymentPage;
import pages.ProductDetailPage;
import utils.PriceCalculator;

import static org.assertj.core.api.Assertions.assertThat;

public class VirtualAccountPaymentTest extends BaseTest {

    @Test
    public void shouldCheckoutUsingVirtualAccountAndValidateTotalPrice() {
        HomePage homePage = new HomePage(driver);
        ProductDetailPage productDetailPage = new ProductDetailPage(driver);
        CartPage cartPage = new CartPage(driver);
        PaymentPage paymentPage = new PaymentPage(driver);
        OrderSuccessPage orderSuccessPage = new OrderSuccessPage(driver);

        // 1. Search product
        homePage.searchProduct("susu");
        
        // 2. Open product detail
        homePage.openFirstProduct();

        // Get product price from details screen
        int productPrice = productDetailPage.getProductPrice();

        // 3. Add to cart
        productDetailPage.addToCart();
        
        // 4. Open shopping cart
        cartPage.openCart();

        // Get checkout parameters from shopping cart screen
        int shippingFee = cartPage.getShippingFee();
        int insuranceFee = cartPage.getInsuranceFee();
        int actualTotalPrice = cartPage.getTotalPrice();

        // Perform calculation validation
        int expectedTotalPrice = PriceCalculator.calculateTotal(
                productPrice,
                shippingFee,
                insuranceFee
        );

        // Assert calculation
        assertThat(actualTotalPrice)
                .as("Total price should equal: product price (%d) + shipping fee (%d) + insurance fee (%d)",
                        productPrice, shippingFee, insuranceFee)
                .isEqualTo(expectedTotalPrice);

        // 5. Click Beli / Buy
        cartPage.clickBuy();

        // 6. Select payment section
        paymentPage.openPaymentSectionIfNeeded();
        
        // 7. Choose Virtual Account
        paymentPage.chooseVirtualAccount();
        
        // 8. Click Pay Now
        paymentPage.clickPayNow();

        // 9. Verify order success redirection
        assertThat(orderSuccessPage.isDisplayed())
                .as("Order success page should be displayed after paying with Virtual Account")
                .isTrue();
    }
}
