# Category rules

A rule picks the category for you. For example: anything whose description contains "uber" goes to **Taxi and ride apps**. Rules work on new transactions that you save without a category and on [imported](../everyday-money/import.md) ones.

**Where:** **Settings** → **Rules**.

## Create a rule

1. Open **Settings** → **Rules** and select **+ Add rule**.
2. Give it a **Name**, for example "Uber rides".
3. Pick the **Category** it assigns.
4. In **When**, choose what to look at and how:
    - **Description**: **Contains**, **Starts with**, **Equals** or **Doesn't contain**, and the **Text**.
    - **Amount**: **Equals**, **Is greater than** or **Is less than**, and the amount.
5. Leave **Active** on and select **Create rule**.

Text is compared without caring about capitals or accents: "Café" and "cafe" match.

![Category rules, with two rules in order of priority](../assets/screenshots/en/save-time/rules.png)

!!! tip "Faster ways to create a rule"
    - In the **Transaction History**, open the actions menu on a transaction and select **Create rule from this transaction**.
    - When you [categorize pending transactions](categorize.md), Goals offers to create the rule for you.

## When does a rule apply?

- When you save a transaction **without a category**. If you pick a category yourself, rules don't touch it.
- When you import a file, for rows with an empty **Category**.
- Only active rules apply. Use the switch on a rule to turn it off without deleting it.

## Choose which rule wins

If several rules match the same transaction, the one higher up the list wins. Use the arrows (**Move up**, **Move down**) to change the order.

## Apply a rule to transactions you already have

1. Select **Apply to existing transactions** (the circular arrows icon) on the rule.
2. Goals tells you how many transactions without a category match it.
3. Optional: select **Also change** the ones that already have another category. Careful: this replaces categories you may have picked by hand.
4. Select **Apply to** to confirm.

## Edit or delete

Use the pencil to edit a rule and the bin to delete it. Deleting a rule doesn't change the transactions it already categorized.

## Related

- [Categorize pending transactions](categorize.md)
- [Import transactions from a file](../everyday-money/import.md)
- [Categories](../everyday-money/categories.md)
