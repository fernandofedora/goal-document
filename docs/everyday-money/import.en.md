# Import transactions from a file

Instead of typing many transactions one by one, fill in our spreadsheet template (you can paste your bank's data into it) and upload it. You review every row before anything is saved.

**Where:** **Transactions** → **Import file**.

## 1. Get the template

1. Open **Transactions** and select **Import file**.
2. Select **Download template** for an empty file, or **Download example** for one with sample rows. Both come in your language, and the **Category** column lists your own categories.

## 2. Fill it in

Write one transaction per row on the **Transactions** sheet, starting at row 2, without changing the headers:

| Column | Required | What to enter |
|---|---|---|
| **Date** | Yes | The day of the transaction, for example 2026-11-13. |
| **Description** | Yes | Up to 255 characters. |
| **Amount** | Yes | A number above 0, with up to 2 decimals and no currency symbol, sign or thousands separator: write 1250.50, not $1,250.50. |
| **Type** | Yes | **Expense** or **Income**. The amount is always positive; this column says which one it is. |
| **Category** | No | One of your categories. Leave it empty and your [category rules](../save-time/rules.md) fill it in. |

!!! tip
    Use one file per account or card: you pick where the transactions go when you upload it. If you copy data from your bank, use **Paste values** so no formulas come along.

Files can be **.xlsx** or **.csv**, up to **5 MB** and **5,000 rows**. Files with formulas, macros (.xlsm) or the old Excel format (.xls) are rejected: save them as .xlsx or .csv.

## 3. Upload and review

1. In **Import into**, pick the account, card or **Cash**.
2. In **File**, choose your file and select **Review file**.

![Import transactions, with the account and the file chosen](../assets/screenshots/en/everyday-money/import-upload.png)

Goals shows every row with its status:

- **New**: will be imported. New rows come selected.
- **Duplicate**: already recorded in that account with the same date, amount and description. Duplicates come unselected; select one only if it really happened twice.
- **Error**: something is wrong with the row, and the reason is shown under it. It can't be imported; fix it in the file and upload it again.

Use **All**, **New**, **Duplicates** and **With errors** to see each group. A row that got its category from a rule says which one.

![The review step, with a duplicate, two new rows and one row with an error](../assets/screenshots/en/everyday-money/import-review.png)

When the selection looks right, select **Import** (the button says how many transactions will be imported). Rows with errors don't stop the rest from being imported.

## Undo an import

Right after importing, select **Undo this import**. Later, open **Import file** again: **Recent imports** lists your last imports, each with an **Undo** button. Undoing deletes every transaction from that import.

## Related

- [Category rules](../save-time/rules.md)
- [Categorize pending transactions](../save-time/categorize.md)
- [Transactions](transactions.md)
