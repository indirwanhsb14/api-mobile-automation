package pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import utils.CurrencyUtils;

public class CartPage extends BasePage {

    public CartPage(AndroidDriver driver) {
        super(driver);
    }

    private final By cartIcon = By.xpath(
            "//*[contains(@content-desc,'Keranjang') or contains(@text,'Keranjang')]"
    );

    private final By shippingFee = By.xpath(
            "//*[contains(@text,'Ongkir') or contains(@text,'Pengiriman')]/following::*[contains(@text,'Rp')][1]"
    );

    private final By insuranceFee = By.xpath(
            "//*[contains(@text,'Asuransi') or contains(@text,'Insurance')]/following::*[contains(@text,'Rp')][1]"
    );

    private final By totalPrice = By.xpath(
            "//*[contains(@text,'Total')]/following::*[contains(@text,'Rp')][1]"
    );

    private final By buyButton = By.xpath(
            "//*[contains(@text,'Beli') or contains(@text,'Checkout')]"
    );

    public void openCart() {
        click(cartIcon);
    }

    public int getShippingFee() {
        return CurrencyUtils.parseRupiahToInt(getText(shippingFee));
    }

    public int getInsuranceFee() {
        return CurrencyUtils.parseRupiahToInt(getText(insuranceFee));
    }

    public int getTotalPrice() {
        return CurrencyUtils.parseRupiahToInt(getText(totalPrice));
    }

    public void clickBuy() {
        click(buyButton);
    }
}
