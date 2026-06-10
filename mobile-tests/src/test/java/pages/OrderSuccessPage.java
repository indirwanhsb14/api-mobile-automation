package pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;

public class OrderSuccessPage extends BasePage {

    public OrderSuccessPage(AndroidDriver driver) {
        super(driver);
    }

    private final By successMessage = By.xpath(
            "//*[contains(@text,'Berhasil') " +
                    "or contains(@text,'Sukses') " +
                    "or contains(@text,'Pesanan') " +
                    "or contains(@text,'Order')]"
    );

    public boolean isDisplayed() {
        return isDisplayed(successMessage);
    }
}
