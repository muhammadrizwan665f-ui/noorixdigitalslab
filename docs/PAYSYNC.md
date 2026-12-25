# PaySync: online wallet top-ups

Optional. Until the three secrets below exist and someone turns it on in Admin > Payment methods, the store works exactly as before. No database migration is needed.

## Set up
1. In PaySync, add your Easypaisa or JazzCash receiving account, and add `https://bmart.store` as a website that uses it.
2. In that website's webhook settings, save `https://bmart.store/api/payments/callback/paysync` for **Test** and for **Live**. Each gives its own `whsec_...` secret.
3. Create a **Live** API key (`ps_live_...`).
4. On this site's Worker in Cloudflare (Settings > Variables and Secrets), add as type *Secret*:
   - `PAYSYNC_URL`: the PaySync address, for example `https://paysync-gateway.<name>.workers.dev`
   - `PAYSYNC_KEY`: the live key
   - `PAYSYNC_WEBHOOK_SECRET`: both webhook secrets, separated by a comma
5. Admin > Payment methods > PaySync: choose **Only staff (testing)**. Customers see nothing yet, and staff can test from PKR 10.
6. In PaySync, run "Try a test payment", then turn on live payments.
7. Pay PKR 10 from a staff account. When it works, choose **All customers**.

The payment method itself (Easypaisa or JazzCash) must also be enabled in Admin > Payment methods.

## Rules in the code
- Only a webhook with a valid signature can credit a wallet, and only if deposit, customer, amount, currency, method and payment id all match.
- A deposit is credited once: the ledger allows one row per deposit, and a repeated webhook gets the same answer without a second credit.
- Test and simulated payments never add money.
- A payment PaySync matched to a phone notification is shown to staff as "phone notification match". It is not confirmation from Easypaisa or JazzCash.
- If a deposit was rejected by staff and PaySync later confirms it, nothing is credited and staff get an alert.
- If PaySync is unreachable, the customer gets the manual form.
