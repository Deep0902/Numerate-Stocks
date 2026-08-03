# SGST Calculator Requirements

## 1. Purpose and Scope

The calculator should help users estimate the selling price, investment gain, and tax payable using simple inputs. It should guide users from their current investment amount to the amount they may need after accounting for profit and tax, while clearly explaining that the result is an estimate and not financial or tax advice.

> **Terminology requirement:** Confirm what **SGST** means before development. In Indian taxation, SGST commonly means **State Goods and Services Tax**, while the requested fields appear to describe a **stock gain or short-term capital gains calculator**. The final product name, tax rules, labels, and help text must match the intended calculation.

## 2. User Flow

1. The user enters the amount they plan to invest or have already invested.
2. The user specifies the gain they want to retain after tax.
3. The user may enter the current stock price to receive stock-level results.
4. The user enters or reviews the expected profit percentage.
5. The calculator validates the information and displays the results.
6. The user can review a simple calculation breakdown, edit any value, or reset the calculator.

## 3. Input Requirements

### Amount

The total amount invested, or the amount the user plans to invest. Display the value in Indian rupees and provide an example such as **₹1,00,000**. The calculator must clearly state whether this amount represents the original investment, purchase value, or another base amount used in the calculation.

**Input behavior:**
- Required field
- Accept positive numbers only
- Support decimal values where needed
- Format using the Indian numbering system
- Do not allow zero, negative values, letters, or unsupported symbols

### Effective Gain Required

The profit the user wants to keep after the estimated tax has been deducted. Explain that the calculator may need to work backward from this value to determine the required pre-tax gain, future amount, and selling price. Clearly indicate whether the user should enter this as rupees or as a percentage.

**Input behavior:**
- Required field
- Use a clearly labelled unit, either **₹** or **%**
- Accept positive numbers only
- Explain the difference between desired gain and profit before tax
- Prevent values outside the supported calculation range

### Current Stock Price (Optional)

The latest purchase or market price of one stock, depending on the chosen calculation method. This value allows the calculator to estimate the number of stocks and the future selling price per stock. If it is not entered, amount-level results should still be calculated and stock-level results should show as unavailable.

**Input behavior:**
- Optional field
- Accept positive rupee values only
- Support decimal prices
- Clearly state whether purchase price or current market price is required
- Hide or disable stock-specific results when this field is empty

### Profit in %

The expected profit before tax, expressed as a percentage of the original amount. Explain that a higher percentage increases the projected gain, future amount, and possible tax. If this value is calculated automatically from the effective gain, make the field read-only and show how the percentage was determined.

**Input behavior:**
- Required unless calculated automatically
- Accept zero or positive percentage values within a defined limit
- Support decimal percentages
- Display the **%** symbol without requiring the user to type it
- Clearly identify whether this is before-tax or after-tax profit

## 4. Output Requirements

### Future Amount

The estimated total value after adding the calculated profit to the original amount. It should help the user understand how much the investment may be worth at the target profit level. State clearly whether this amount is shown before tax or after tax and display the calculation in a simple breakdown.

### Effective Gain

The estimated profit the user keeps after the calculated tax is deducted. This result should be compared with the user’s required effective gain so they can see whether the target has been met. If there is a difference caused by rounding, display it clearly rather than silently adjusting the value.

### Tax to Be Paid

The estimated tax applied to the taxable profit. Show the tax rate or rule used, the profit amount on which tax was calculated, and whether any additional charges are included. Clearly label this as an estimate because the actual amount may depend on current tax rules and the user’s circumstances.

### Profit in Rupees

The projected profit before tax, calculated from the original amount and profit percentage. Showing the gain in rupees makes the percentage easier to understand and allows the user to compare the gross profit with the effective gain retained after tax. Display both figures together in the calculation breakdown.

### Future Stock Price (to Sell)

The estimated price per stock at which the user may need to sell to reach the target result. This output should appear only when a valid current stock price is available. Explain that actual selling outcomes may differ because of fees, price movement, taxes, and the number of stocks held.

### Number of Stocks

The estimated number of stocks represented by the entered amount and stock price. State whether partial stocks are supported. If only whole stocks are allowed, round down and separately show the unallocated balance so the user understands why the complete amount may not be invested or included in the projection.

## 5. Calculation and Tax Rules

- Define a single, documented formula for every output.
- Clearly distinguish profit before tax from gain after tax.
- Confirm whether the desired effective gain is entered as rupees or percentage.
- Keep the tax rate and related rules configurable rather than permanently fixed in the interface.
- Display the tax rate and rule used for each calculation.
- Define whether brokerage, transaction charges, cess, surcharge, and other costs are included or excluded.
- Do not calculate tax on the original investment amount unless that is explicitly required by the confirmed tax model.
- Calculate using full precision and round only the displayed results.
- Define a consistent rounding rule for currency, percentages, stock prices, and stock quantities.
- Recalculate results immediately after a valid input changes, or provide a clearly labelled **Calculate** button.

## 6. Validation and Error Messages

- Place each message directly below the field that needs attention.
- Use plain guidance such as **Enter an amount greater than ₹0** instead of technical error codes.
- Do not display results when required inputs are missing or invalid.
- Prevent unsupported characters, negative values, and unrealistic percentage values.
- Explain conflicts between inputs, such as a desired gain that cannot be reached with the entered profit percentage.
- Preserve valid entries when another field contains an error.
- Provide a clear message when stock-specific outputs cannot be calculated because the current stock price is missing.

## 7. Results Presentation

- Show results in the same order as the user’s decision process: future amount, profit, tax, effective gain, and stock-level details.
- Display rupee values with the **₹** symbol and Indian digit grouping.
- Visually separate values before tax from values after tax.
- Include a collapsible **How this was calculated** section with short, step-by-step arithmetic.
- Identify calculated values as estimates.
- Show unavailable optional results as **Not available** with a short explanation rather than displaying zero.
- Provide **Edit inputs**, **Reset**, and, if needed, **Copy results** actions.

## 8. Guidance and Help Content

- Add a short example using simple figures near the form or inside a help section.
- Explain unfamiliar terms beside the relevant field using helper text or an accessible information button.
- Avoid unexplained abbreviations and tax terminology.
- State which date or tax year the configured tax rules apply to.
- Explain what is not included in the estimate, such as fees or additional taxes, when applicable.
- Provide a visible reminder that users should verify important tax decisions with a qualified professional.

## 9. Accessibility and Usability

- Every field must have a visible label that remains available after the user enters a value.
- Do not use placeholder text as the only label or instruction.
- Support keyboard-only navigation with a logical focus order.
- Associate helper text and error messages with their fields for screen readers.
- Use sufficient colour contrast and do not rely on colour alone to communicate status.
- Make buttons and input controls easy to use on mobile screens.
- Announce recalculated results to assistive technology without unexpectedly moving keyboard focus.
- Use clear language, readable spacing, and familiar currency and percentage formats.

## 10. Acceptance Criteria

- A user can complete the calculator without needing prior tax or investment knowledge.
- Each input explains what to enter, why it matters, and whether it is required.
- Every output states what it means and whether it is before or after tax.
- Amount-level results work without the optional stock price.
- Stock-level outputs appear only when the required stock price is valid.
- Invalid values produce clear, field-specific guidance.
- The calculation breakdown reproduces the displayed results using the documented formulas and rounding rules.
- The applicable tax rate, tax period, and included or excluded charges are visible.
- The interface works on mobile and desktop and can be completed using a keyboard and screen reader.
- Resetting the calculator clears all inputs, outputs, validation messages, and calculation details.

## 11. Decisions Required Before Development

- Confirm whether **SGST** refers to State GST, short-term capital gains tax, or another tax model.
- Confirm whether **Effective gain required** is entered in rupees or percentage.
- Confirm whether **Current stock price** means purchase price or current market price.
- Confirm whether **Profit in %** is entered by the user or calculated automatically.
- Define the applicable tax rate, tax period, exemptions, and additional charges.
- Define whether brokerage and transaction costs are included.
- Define whether fractional stocks are supported.
- Approve formulas, rounding rules, minimum and maximum values, and example calculations before implementation.
