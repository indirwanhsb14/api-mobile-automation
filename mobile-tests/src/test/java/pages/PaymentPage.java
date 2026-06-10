package pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class PaymentPage extends BasePage {

    public PaymentPage(AndroidDriver driver) {
        super(driver);
    }

    private final By paymentSection = By.xpath(
            "//*[contains(@text,'Pembayaran') or contains(@text,'Payment')]"
    );

    private final By virtualAccountOption = By.xpath(
            "//*[contains(@text,'Virtual Account') or contains(@text,'VA')]"
    );

    private final By payNowButton = By.xpath(
            "//*[contains(@text,'Bayar sekarang') or contains(@text,'Bayar Sekarang') or contains(@text,'Pay Now')]"
    );

    public void openPaymentSectionIfNeeded() {
        if (isDisplayed(paymentSection)) {
            click(paymentSection);
        }
    }

    public void chooseVirtualAccount() {
        click(virtualAccountOption);
    }

    public void clickPayNow() {
        click(payNowButton);
    }
}
