# Klik Indomaret Android App - Mobile Automation Test Suite

This repository contains the mobile test automation module for the **Klik Indomaret** Android Application, built as part of the Technical Assessment.

---

## Tech Stack
* **Language:** Java 17
* **Test Framework:** TestNG
* **Automation Library:** Appium (Java Client v9.x)
* **Design Pattern:** Page Object Model (POM)
* **Build Tool:** Maven

---

## Directory Structure
```text
mobile-tests/
├── src/
│   └── test/
│       └── java/
│           ├── base/
│           │   └── BaseTest.java                  # Appium driver setup & teardown
│           ├── pages/
│           │   ├── BasePage.java                  # Driver wait & interaction helpers
│           │   ├── HomePage.java                  # Product search Page Object
│           │   ├── ProductDetailPage.java         # Product detail Page Object
│           │   ├── CartPage.java                  # Shopping cart Page Object
│           │   ├── PaymentPage.java               # Payment flow Page Object
│           │   └── OrderSuccessPage.java          # Order success Page Object
│           ├── utils/
│           │   ├── CurrencyUtils.java             # Rupiah currency sanitizer
│           │   └── PriceCalculator.java           # Math calculation helpers
│           └── tests/
│               └── VirtualAccountPaymentTest.java # E2E Test Suite and Assertions
├── pom.xml                                        # Maven dependencies
└── README.md                                      # Project documentation
```

---

## APK Information
* **Package Name:** `com.indomaret.klikindomaret`
* **Launcher Activity:** `.ngsCexmFBytBw`

---

## Setup & Compilation

### 1. Prerequisites
Ensure you have **Java Development Kit (JDK) 17** and **Apache Maven** installed on your system.

### 2. Compile Framework Dependencies
Navigate to the `mobile-tests` directory and compile the test classes to verify configuration:
```bash
cd mobile-tests
mvn clean test-compile
```

---

## Test Scenario & Calculation Assertions

### E2E Flow Covered
1. Launch **Klik Indomaret** app and handle permissions.
2. Search for a product (e.g. `"susu"`).
3. Open the first product's details page.
4. Extract product price and click "Add to Cart".
5. Navigate to the shopping cart.
6. Extract shipping fee, insurance fee, and total price.
7. Validate total checkout price:
   $$\text{Expected Total} = \text{Product Price} + \text{Shipping Fee} + \text{Insurance Fee}$$
8. Click "Beli" (Buy).
9. Open the payment section, select **Virtual Account**, and click "Bayar Sekarang" (Pay Now).
10. Confirm redirect to the **Order Success Page**.

---

## Device & Emulator Limitations (Important Note)

> [!WARNING]
> **Application Emulator Compatibility Issue:**
>
> During assessment preparation, the Klik Indomaret APK was installed on standard Android emulators (API 30/31). However, the app crashes immediately upon launch with the message:
>
> *`Klik Indomaret keeps stopping`*
>
> **Implications on Locators:**
> Due to this runtime crash, exact XML attribute values (`resource-id`, `bounds`, etc.) could not be extracted or verified via Appium Inspector.
>
> The page objects are prepared with generic, robust XPath and text/content-desc matching patterns. Once the app is deployed on a compatible physical device or real-device cloud (e.g. BrowserStack, SauceLabs), you can easily inspect and update the selectors in the Page Object classes if they differ from standard layouts.
