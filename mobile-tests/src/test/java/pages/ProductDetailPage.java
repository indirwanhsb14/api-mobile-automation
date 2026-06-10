package pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import utils.CurrencyUtils;

public class ProductDetailPage extends BasePage {

    public ProductDetailPage(AndroidDriver driver) {
        super(driver);
    }

    private final By productPrice = By.xpath(
            "(//*[contains(@text,'Rp')])[1]"
    );

    private final By addToCartButton = By.xpath(
            "//*[contains(@text,'Keranjang') or contains(@text,'Tambah') or contains(@text,'Add')]"
    );

    public int getProductPrice() {
        return CurrencyUtils.parseRupiahToInt(getText(productPrice));
    }

    public void addToCart() {
        click(addToCartButton);
    }
}
