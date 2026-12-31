# Scheduled payments

A scheduled payment is an expense or income that repeats, such as rent, a subscription or your salary. On each due date, Goals records the transaction for you.

**Where:** **Scheduled Payments** in the menu.

## Create a scheduled payment

1. Open **Scheduled Payments** and select **+ New Payment**.
2. Fill in:
    - **Name**: for example, "Rent".
    - **Type**: **Expense** or **Income**.
    - **Amount**.
    - **Period**: **Daily**, **Weekly**, **Bi-weekly**, **Monthly**, **Quarterly** or **Yearly**.
    - **Category**.
    - **Start Date**: the first time it is recorded.
    - **End Date**, or leave **No end date** for one that keeps going.
    - **Description (optional)**.
    - **Payment Method**: **Cash**, **Card** (then pick the card) or **Account** (then pick the account).
3. Select **Create Payment**.

Each card shows the amount, the period, the category, how it is paid and **Next due**. At the top you see how many are active and roughly what they add up to per month.

![Scheduled Payments with three active payments and one paused](../assets/screenshots/en/plans/scheduled-payments.png)

## What happens on the due date

- Early each day, Goals records every payment that is due as a transaction, with the payment's amount, category and payment method. You find it in **Transactions** like any other.
- If a due date was missed (for example, the service was down), Goals catches up and records every missed one. It never records the same date twice.
- A monthly payment that starts on the 31st is recorded on the last day of shorter months.
- When the **End Date** passes, the payment stops by itself and shows as **paused**.

## Pause or resume

- Select **Pause** to stop a payment for a while. Nothing is recorded while it is paused.
- Select **Resume** to start again. It continues from the next due date; the dates that passed while it was paused are skipped, not recorded.

!!! note
    If Goals can't record a payment (for example, its card or account no longer exists), it pauses the payment so it doesn't keep failing. Fix it with **Edit** and select **Resume**: the dates it missed are recorded then.

## Change or delete

- **Edit** opens the same form. Select **Save Changes** when you are done. Changes apply to the next due dates, not to transactions already recorded.
- **Delete** removes the scheduled payment. The transactions it already recorded stay.

## Related

- [Transactions](../everyday-money/transactions.md)
- [Budgets](budgets.md)
- [Category rules](../save-time/rules.md)
