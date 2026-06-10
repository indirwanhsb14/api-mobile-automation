package utils;

public class CurrencyUtils {

    public static int parseRupiahToInt(String amountText) {
        if (amountText == null || amountText.isBlank()) {
            return 0;
        }

        String numeric = amountText
                .replace("Rp", "")
                .replace(".", "")
                .replace(",", "")
                .replace(" ", "")
                .replace("-", "0")
                .trim();

        if (numeric.isEmpty()) {
            return 0;
        }

        try {
            return Integer.parseInt(numeric);
        } catch (NumberFormatException e) {
            return 0;
        }
    }
}
