package pages;

import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.nativekey.AndroidKey;
import io.appium.java_client.android.nativekey.KeyEvent;
import org.openqa.selenium.By;

public class HomePage extends BasePage {

    public HomePage(AndroidDriver driver) {
        super(driver);
    }

    private final By searchInput = By.xpath(
            "//*[contains(@text,'Cari') or contains(@text,'Search') or contains(@content-desc,'Cari')]"
    );

    private final By firstProduct = By.xpath(
            "(//*[contains(@text,'Rp')]/ancestor::*[@clickable='true'])[1]"
    );

    public void searchProduct(String keyword) {
        click(searchInput);
        type(searchInput, keyword);
        driver.pressKey(new KeyEvent(AndroidKey.ENTER));
    }

    public void openFirstProduct() {
        click(firstProduct);
    }
}
