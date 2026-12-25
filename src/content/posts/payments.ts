import { articles } from '../blog_types';

export const PAYMENTS = articles('payments', [
  {
    slug: 'pay-online-in-pakistan-without-credit-card',
    title: 'How to Pay Online in Pakistan Without a Credit Card',
    description: 'No credit card? Compare mobile wallets, bank transfer, Raast and cash deposit for online payments in Pakistan, with the checks to make before you send.',
    more: ['easypaisa-jazzcash-or-bank-transfer', 'how-to-find-your-transaction-id', 'raast-payments-explained'],
    shop: { products: ['netflix-03dc', 'canva-pro-a7b0'], category: 'streaming' },
    body: `
You do not need a credit card to buy online in Pakistan. Most people already have what they need on their phone: a mobile wallet or a banking app. The real question is which one suits the payment you are about to make.

## Your four main options

### Mobile wallet
Easypaisa, JazzCash, SadaPay, NayaPay and similar apps let you send money to another account from your phone. You can open one with your CNIC, and you can top it up from a bank account or at an agent shop. This suits small and medium payments.

### Bank transfer from your banking app
If your salary already goes into a bank account, you may not need a wallet at all. Add the seller as a payee, send the amount and keep the receipt. Many banks ask you to add a new payee first, which can take a few extra minutes the first time.

### Raast
Raast is the instant payment system run by the State Bank of Pakistan. You reach it from inside your bank or wallet app. It can move money between different banks and wallets, using an IBAN or a registered mobile number. Our [guide to Raast](/blog/raast-payments-explained) explains it in more detail.

### Cash at an agent
No account at all? A mobile wallet shop can usually deposit cash into a wallet account for you. Ask for the printed or SMS confirmation, because you will need the transaction ID. Ask about the fee before handing over the cash.

## Which one should you pick?

- **Small payment, need it quickly:** a wallet-to-wallet transfer within the same app.
- **Different bank or wallet from the seller:** Raast or a normal bank transfer.
- **Large amount:** a bank transfer, because the limits are usually higher and the record is easier to use later.
- **No account:** cash through an agent, with a receipt.

## Five checks before you press send

1. Compare the **account title** shown by your app with the name on the store's payment page. Stop if they do not match.
2. Enter the exact amount you were asked for. Rounding it up or down slows down checking.
3. Copy the account number instead of typing it.
4. Take a screenshot of the success screen and note the transaction ID.
5. Submit the payment details on the website itself, not to a stranger in a chat.

## What about foreign websites?

Some international sites accept only cards. Your options are a debit card that your bank has enabled for online international use, or a virtual card from a wallet that offers one. Check the currency conversion charge first, because it is added by your bank and not shown by the website. For services sold by a local store, you can avoid conversion completely and pay in rupees.

## Paying on B-MART

B-MART uses a wallet system. You add money once with [a local method, bank transfer or USDT](/blog/how-the-bmart-wallet-works), then use that balance for your orders. The payment page shows the account title, number and, for some methods, a QR code you can scan or save to your phone.`,
  },
  {
    slug: 'easypaisa-jazzcash-or-bank-transfer',
    title: 'Easypaisa, JazzCash or Bank Transfer: Which to Use?',
    description: 'A practical comparison of Easypaisa, JazzCash and bank transfer for paying online stores in Pakistan: speed, limits, fees, proof and what to do if it fails.',
    more: ['pay-online-in-pakistan-without-credit-card', 'how-to-find-your-transaction-id', 'fake-payment-screenshots'],
    shop: { category: 'streaming' },
    body: `
All three work. The best choice depends on where your money already is, how much you are sending and how quickly the seller can confirm it.

## Start with one simple rule

Use the **same service as the seller** whenever you can. An Easypaisa to Easypaisa payment, or a JazzCash to JazzCash payment, stays inside one system. The account title shows before you confirm, and both sides normally see the same record. When money crosses from one service to another, each side can show a different reference number, which makes checking slower.

## Compare them on what matters

### Speed
Transfers inside one wallet normally arrive in moments. Transfers between banks and wallets are usually quick too, but can be delayed when one side has a technical problem or maintenance at night.

### Limits
Wallets have daily and monthly limits that depend on how your account was verified. If your payment is refused although you have enough balance, a limit is the most common reason. Biometric verification normally raises it. Bank accounts tend to allow larger transfers.

### Fees
Fees change, so look at the confirmation screen. It shows the charge before you approve. If the fee is taken from the amount instead of added on top, the seller receives less than you intended, and the payment will not match.

### Proof
A bank transfer gives you a statement entry that you can find months later. Wallets keep a history as well, but screenshots are easy to lose. Save the transaction ID as text, not only as an image.

## A worked example

Suppose you want to add PKR 1,199 to a store wallet and you have PKR 1,200 in JazzCash. The store lists both an Easypaisa and a JazzCash account.

- Choose the store's **JazzCash** account, because your money is already there.
- Check that a fee would not push you over your balance.
- Send exactly PKR 1,199, not 1,200. The exact figure is how your payment is recognised among others.

## If the payment fails

1. Look at your balance and history first. Do not send again until you know what happened.
2. If the money left your account but the receiver has nothing, wait a little. Failed transfers are often reversed automatically.
3. Still missing? Contact your wallet or bank with the transaction ID, because only they can trace it.
4. Tell the store as well, so your order is not treated as abandoned.

## So which one?

Choose the wallet you already use for everyday small orders. Choose a bank transfer for bigger amounts or when you need a formal record. Keep a second method ready for the day when one of the apps is down.`,
  },
  {
    slug: 'raast-payments-explained',
    title: 'Raast Payments Explained for Everyday Users',
    description: 'What Raast is, how a Raast ID works, how to send money with it, and why the sender and receiver can see different reference numbers.',
    more: ['easypaisa-jazzcash-or-bank-transfer', 'how-to-find-your-transaction-id', 'pay-online-in-pakistan-without-credit-card'],
    body: `
Raast is Pakistan's instant payment system, run by the State Bank of Pakistan. It is not an app. It is the road that money travels on between banks and wallets, and you use it from inside the banking or wallet app you already have.

## What is a Raast ID?

A Raast ID connects your **mobile number** to one bank or wallet account. After you register it, people can send you money with your phone number, without asking for a 24-character IBAN.

You can link one number to one account at a time. If you want payments to arrive somewhere else, you remove the link in the first app and register it in the second.

## How to register

1. Open your bank or wallet app and look for Raast in the menu.
2. Choose to create or link a Raast ID.
3. Confirm the mobile number registered with that bank.
4. Pick the account that should receive the money.

The names of the menus differ from app to app, but these steps stay the same.

## How to send money

1. Choose Raast in your app, then enter a mobile number or an IBAN.
2. Read the account title that appears. This is your main protection against a wrong number.
3. Enter the amount, check any fee shown, and confirm.
4. Save the reference number.

## Why do the two sides see different IDs?

This surprises many people. When money moves between two different institutions, the sending app and the receiving app can each create **their own transaction ID**. You might see one number while the receiver sees another for the same payment. Nothing is wrong.

It does mean that a seller cannot always find your payment using your ID alone. Help them by giving:

- the exact amount
- the date and time
- the name on the account you paid from
- your own transaction ID

## Common problems

- **"No account found":** the person has not registered that number for Raast. Ask for the IBAN.
- **The wrong bank appears:** the number is linked to an account the receiver has forgotten about. They need to change it.
- **The money left but did not arrive:** contact your own bank first. The sender's bank can start a trace.

## Is it safe?

The system itself is official, but a payment you approve is a real payment. Raast cannot tell whether a seller is honest. Nobody needs your PIN, your password or an OTP to send you money, so refuse any request for them. Our article on [WhatsApp and OTP scams](/blog/whatsapp-otp-scams) shows how these requests usually look.`,
  },
  {
    slug: 'how-to-find-your-transaction-id',
    title: 'How to Find Your Transaction ID (TRX ID or TID)',
    description: 'Where to find the transaction ID for Easypaisa, JazzCash, bank transfers and USDT, how to copy it correctly, and what to do if you deleted the message.',
    more: ['easypaisa-jazzcash-or-bank-transfer', 'fake-payment-screenshots', 'pay-with-a-qr-code-from-your-gallery'],
    body: `
A transaction ID is the reference number of one payment. You may see it written as TRX ID, TID, reference number, or hash in the case of crypto. Stores ask for it because it lets them find your payment among many others.

## Where to look

### Mobile wallets
- On the **success screen** right after you pay.
- In the **SMS** or app notification that follows.
- In the app's **transaction history**. Open the payment to see its details.

### Bank transfer
Open the transaction in your banking app's history or activity section. It may be called a reference number, STAN or transaction reference. If you see several numbers, share the receipt as well as the number.

### USDT and other crypto
Open the withdrawal in your exchange or wallet and copy the **TxID** or hash. It is a long string of letters and numbers. A withdrawal that is still "processing" does not have one yet, so wait a few minutes.

## Copy it, do not type it

Transaction IDs are easy to mistype. The usual mistakes are:

- the letter O instead of the number 0
- the letter I instead of the number 1
- leaving out the last digits because the screen cut them off
- copying your account number or phone number by accident

Press and hold the number in the SMS to copy it. If you can only see it in an image, read it back to yourself in groups of three digits.

## I deleted the SMS

The app still has it. Open the history, filter by date, and look for the amount. If you paid at a shop, ask the agent to look it up while it is still the same day, and take the phone number you gave them.

## My ID does not match the store's record

This is normal for payments between two different banks or wallets, because each side can create its own number. Give the store the exact amount, the time and the name of the account you paid from. There is more on this in our [Raast guide](/blog/raast-payments-explained).

## Who should you give it to?

A transaction ID cannot be used to take money from you. Still, someone could use it to claim **your** payment as theirs. Enter it only on the store's own payment page or in its official support chat, and never post it in a public group or comment.

## Never share these

- your wallet or bank PIN
- a one-time password (OTP)
- your card's CVV
- your crypto recovery phrase

No shop needs any of these to check a payment.`,
  },
  {
    slug: 'pay-with-a-qr-code-from-your-gallery',
    title: 'How to Pay with a QR Code Saved on Your Phone',
    description: 'Shopping on the same phone you pay with? Save the payment QR code, open it from your gallery in your wallet app, and check the name before you confirm.',
    more: ['how-to-find-your-transaction-id', 'easypaisa-jazzcash-or-bank-transfer', 'how-to-pay-with-usdt-trc20'],
    body: `
A QR code is easy to scan when it is on a computer screen or a shop counter. But what if the code is on the same phone you want to pay with? You cannot point a camera at its own screen. The answer is to save the code as a picture and let the payment app read it from your gallery.

## Step by step

1. On the payment page, press **Download QR**. The picture is saved to your gallery or your Downloads folder.
2. Open your wallet, bank or exchange app and choose Scan or QR Pay.
3. On the camera screen, look for a small **gallery**, picture or upload icon.
4. Select the saved QR image.
5. Read the account title that appears, enter the exact amount and confirm.
6. Copy the transaction ID and return to the website to submit it.

## My app has no gallery option

Not every app can read a saved picture. You have three easy alternatives:

- Copy the account number from the payment page and paste it into a normal transfer.
- Send the QR picture to another phone or a computer and scan it from that screen.
- Take a screenshot of the page and open it in another payment app that does support pictures.

## What is inside the code?

A payment QR normally contains the account to pay, and sometimes a name or an amount. It saves typing, and so avoids wrong digits. It does not make the payment for you: nothing is sent until you approve it with your PIN or fingerprint.

## Check these before you confirm

- **The name.** It should match the account title on the store's page.
- **The amount.** Many codes carry no amount, so you type it yourself.
- **The source.** Use only the code from the store's own payment page. Do not use a picture forwarded in a chat, because a code cannot be checked by looking at it.

## You never scan to receive money

A common trick is to send someone a QR code and say "scan this to receive your refund". Scanning a payment code and entering your PIN **sends** money. To receive money you only share your own account number or your own code.

## Delete old codes

Stores sometimes change their receiving accounts. Download a fresh code each time you pay, instead of reusing a picture from last month. It takes one tap and avoids paying an account that is no longer in use.`,
  },
  {
    slug: 'how-to-spot-a-fake-online-store',
    title: 'How to Spot a Fake Online Store: 12 Quick Checks',
    description: 'A short checklist for judging an unfamiliar online store before you pay, including the domain, contact details, policies, reviews and payment methods.',
    more: ['fake-payment-screenshots', 'how-to-choose-digital-services-safely', 'whatsapp-otp-scams'],
    body: `
Most fake stores do not fail on one big thing. They fail on several small ones. Spend three minutes on these checks before you pay a store you have never used.

## The website itself

1. **Read the address slowly.** Extra words, swapped letters and unusual endings are a favourite way to copy a known shop.
2. **Do not rely on the padlock.** It means the connection is encrypted. A dishonest site can have one too.
3. **Open several pages.** Copied stores often have a good home page and broken or empty pages behind it.
4. **Search a sentence from the About page.** If the same text appears on ten other shops, it was copied.

## The people behind it

5. **Look for more than one contact method.** An address, an email and a phone number are better than a form alone.
6. **Ask a question before you buy.** A real seller can tell you how the product is delivered and what happens if it does not work.
7. **Check the social pages.** Look at how old the posts are and what people write in the comments, not at the follower count.

## The offer

8. **Compare the price with two other sellers.** A bargain is possible. A price far below everyone else needs an explanation.
9. **Watch for pressure.** Timers that restart when you refresh, or "only one left" on a digital item, are signs of a site that does not play fair.
10. **Read the refund policy.** It should say what is covered, for how long, and how to make a claim.

## The payment

11. **Match the account name.** The name your wallet app shows should make sense for the business. If the seller gives you a different personal account every time, stop.
12. **Pay on the site, not in a side chat.** An order number created by the website protects you more than a promise in a message.

## Test with a small order

If everything looks fine and you are still unsure, buy the cheapest item first. You will learn how quickly they deliver, how they answer questions and whether the product matches its description. That costs less than a mistake on a yearly plan.

## Already paid a fake store?

- Contact your bank or wallet at once and give them the transaction ID.
- Keep the chat, the web address and the receipts. Do not delete anything.
- Change your password if you used the same one elsewhere.
- Report it. In Pakistan, cybercrime complaints go to the national cybercrime agency. In other countries, look for your national fraud reporting centre.

The same checks apply to us. Before ordering from B-MART, read the [refund policy](/page/refund), look at the [support page](/support) and message us with a question.`,
  },
  {
    slug: 'fake-payment-screenshots',
    title: 'Fake Payment Screenshots: A Guide for Small Sellers',
    description: 'Edited receipts cost small shops real money. Learn how the trick works, how to confirm a payment properly, and what to tell customers without being rude.',
    more: ['how-to-find-your-transaction-id', 'start-an-online-store-in-pakistan', 'whatsapp-otp-scams'],
    shop: { products: ['whatsapp-ai-chatbot-setup-f864'], category: 'social' },
    body: `
A buyer sends a screenshot that says "Payment successful". You send the goods. An hour later you open your account and nothing has arrived. If you sell on WhatsApp, Instagram or from a small shop, you will meet this sooner or later.

## How the trick works

- An old receipt is edited to show a new date and amount.
- An app or web page creates a picture that looks like a real wallet receipt.
- A genuine payment was made, but to a different account.
- A message that looks like a bank SMS is sent to you from a normal phone number.
- A payment is **scheduled** instead of sent, and cancelled after you deliver.

## The only rule that works

**Trust your own account, never the customer's screen.** Open your wallet or bank app yourself and look at the history. A picture, a forwarded SMS or a phone held up in front of you is not proof.

## A 30-second check

1. Open your own app and go to the transaction list, not the notification.
2. Find the exact amount.
3. Compare the time with the time the customer claims.
4. Compare the sender's name.
5. Mark that payment as used in your notes, so the same receipt cannot buy two orders.

The last step matters more than people think. Reusing one real receipt is as common as faking one.

## When the numbers do not match

Do not accuse anyone yet. Payments between different banks and wallets can show a different transaction ID on each side. Ask for the sender's account name and the exact time. If those match a payment in your history, it is probably genuine. If nothing in your history has that amount, it has not arrived.

## What to say to the customer

You can be firm and polite at the same time:

- "Thank you. I will send it as soon as the amount shows in my account."
- "It has not reached me yet. Could you check the account number you sent it to?"
- "Transfers can be delayed. Your order is saved and I will message you when it arrives."

Honest customers accept this. People who push you to hurry are telling you something.

## Make it easier on yourself

- Publish your rule: "Orders are sent after the payment is confirmed in our account."
- Give every order its own number and write it next to the payment.
- Use slightly different totals when two orders are the same price, so they are easy to tell apart.
- Keep a shared list if more than one person confirms payments.

As your shop grows, move orders from chat to a website where each payment is linked to one order. Our article on [starting an online store in Pakistan](/blog/start-an-online-store-in-pakistan) covers the first steps.`,
  },
  {
    slug: 'usdt-networks-trc20-bep20-erc20',
    title: 'USDT Networks Compared: TRC20, BEP20 and ERC20',
    description: 'The same USDT can travel on different blockchains. Learn how TRC20, BEP20 and ERC20 differ, how to recognise an address, and how to avoid a lost payment.',
    more: ['what-is-usdt-and-why-use-it', 'how-to-pay-with-usdt-trc20', 'how-to-find-your-transaction-id'],
    body: `
USDT is one token, but it exists on several blockchains. When you withdraw it, your exchange asks you to choose a **network**. That one menu is where most lost payments happen.

## Think of it as delivery companies

The parcel is the same, but each company has its own route and its own depots. If you send a parcel with one company and the receiver waits at another company's depot, it will not be found. The network you choose must be the network the receiver asked for.

## The three you will see most

### TRC20
USDT on the TRON network. It is popular for payments between people and shops. Addresses start with a capital **T**.

### BEP20
USDT on BNB Smart Chain. Fees are usually low. Addresses start with **0x**.

### ERC20
USDT on Ethereum. It is widely supported, but fees rise when the network is busy, which can make it a poor choice for small payments. Addresses also start with **0x**.

## The dangerous pair

TRC20 addresses look different, so a mix-up is usually blocked by the app. BEP20 and ERC20 addresses have **exactly the same format**. Your wallet cannot tell you that you picked the wrong one. If the store writes BEP20 and you send on ERC20, the transfer succeeds, but it lands on a network the store may not be watching.

## Before every transfer

1. Read the network name written next to the address on the payment page.
2. Choose the same name in your exchange.
3. Compare the first four and last four characters of the address after pasting.
4. Look at the fee, and check whether it is taken from the amount. If you must deliver 10 USDT and the fee is 1, you may need to enter 11.
5. For a large payment, send a small test first.

## Sent on the wrong network?

Do not send again yet. Contact the receiver with the transaction hash and the network you used. If they control the private key of that address, they may be able to recover it. If the address belongs to an exchange, only that exchange can help, and it may charge a fee or refuse. Recovery is never certain.

Ignore strangers who offer to recover lost crypto for a fee. That is a second scam aimed at people who have just lost money.

## Which network should you use?

The one the seller lists. If the seller lists several, choose the cheapest one your exchange supports. On B-MART the network is written on the payment page, and our [TRC20 walkthrough](/blog/how-to-pay-with-usdt-trc20) shows the full process.`,
  },
  {
    slug: 'shared-private-or-own-account-subscriptions',
    title: 'Shared, Private or Own-Account: Subscription Types',
    description: 'Why does one plan cost less than another? Understand shared logins, private screens, full accounts and activation on your own email before you order.',
    more: ['monthly-vs-yearly-subscription-plans', 'digital-product-refunds-explained', 'how-digital-subscriptions-work'],
    shop: { products: ['prime-video-single-private-screen-486b', 'netflix-03dc', 'capcut-pro-c6fc', 'canva-pro-a7b0'], category: 'streaming' },
    body: `
Two listings for the same service can have very different prices. Often the difference is not quality. It is the **type of access**. Knowing the four common types will save you from buying the wrong one.

## 1. Shared access

Several people use one login. It is the cheapest type, and it comes with real limits:

- You cannot change the password or email.
- Other users may see your history or recent projects.
- You can be signed out if too many people are online together.
- The service provider may not allow it, so access can stop.

It can be acceptable for trying a tool. Avoid it for client work, private documents or anything you cannot afford to lose.

## 2. Private screen or profile

The account has several profiles and one belongs to you, often locked with a PIN. Your watch list stays separate. Use only your own profile and one device at a time, unless the product page says something else.

## 3. Full account

You receive the whole account and can use all its screens. This costs more, but makes sense for a family. Ask whether you may change the password, and what happens at renewal.

## 4. Activation on your own account

Your own email is upgraded, through an invitation or a redeem link. You keep your files, history and settings when the plan ends. For design, AI and productivity tools, this is usually the best choice, because your work stays with you.

## Which one fits you?

- **Trying a tool for a week:** shared can be enough.
- **Watching alone:** a private screen.
- **A family:** a full account, or a plan bought directly from the provider.
- **Work, study or anything personal:** activation on your own email.

## Questions to ask before paying

1. Will I use my own email or a login you give me?
2. How many devices can I use at once?
3. If it stops working, do you replace it, and for how many days?
4. May I change the password?
5. Does it renew, or does it simply end?

A seller who answers these clearly is worth more than a slightly lower price.

## Is a third-party seller the same as buying direct?

No, and it is better to be clear about it. Buying from the provider gives you their terms, their support and their billing. A reseller may offer local payment methods or lower prices, but your support and replacement come from the **reseller**. Read the terms on the product page, and use the official plan when you need guaranteed long-term access.

## Look after what you bought

Do not post logins in groups, do not change details you were asked not to change, and save your order number. If something stops working, that number is the fastest way to get help.`,
  },
  {
    slug: 'giving-a-digital-subscription-as-a-gift',
    title: 'How to Give a Digital Subscription as a Gift',
    description: 'A digital gift arrives the same day and needs no wrapping. How to choose the right one, collect the details you need and avoid an awkward surprise.',
    more: ['shared-private-or-own-account-subscriptions', 'monthly-vs-yearly-subscription-plans', 'choose-a-streaming-service-for-your-family'],
    shop: { products: ['spotify-premium-79f9', 'canva-pro-a7b0', 'pubg-uc-global-region-6411', 'crunchyroll-cee5'], category: 'streaming' },
    body: `
A digital gift solves two problems at once: you are out of time, and the person lives far away. It can also go wrong in ways a box of sweets cannot. A little planning fixes that.

## Match the gift to the habit

Do not ask "what is popular?" Ask "what do they already do every day?"

- **Always wearing headphones:** a music plan.
- **Watches a series every night:** a streaming plan for a service they do not have yet.
- **Follows anime:** a service with a large anime library.
- **Makes posts for a shop or a club:** a design tool.
- **Edits videos on the phone:** a video editor plan.
- **Plays with friends every evening:** in-game currency for their game.

## Find out three things quietly

1. **Do they already have it?** Ask to watch or listen together and see which app they open.
2. **Which device do they use?** A TV app is no use to someone with only a phone.
3. **Which email or player ID?** Some gifts are activated on the person's own account. For game currency, one wrong digit in the ID sends your gift to a stranger.

## How long should it last?

One month is a nice small gift. Three months feels generous and gives them time to enjoy it. A full year is right only when you are sure they will use it. Our comparison of [monthly and yearly plans](/blog/monthly-vs-yearly-subscription-plans) explains when longer is better value.

## Tell them the end date

This is the part people forget. Write it in the message: "This runs until the end of March and will not charge you." The person can then enjoy it without worrying about a surprise bill.

## A message you can copy

> "Happy birthday! I got you three months of music without ads. Your login details are below. Nothing to pay, it simply ends in March. Let me know if it gives you any trouble."

## Send it safely

- Send login details in a private message, never in a family group.
- Order a day early if the product is delivered by a team and not automatically.
- Keep the order number yourself. If something does not work, you can contact support without asking them to do it.

## When a digital gift is the wrong idea

Skip it if the person has a slow or limited connection, rarely uses the device, or would need you to set up everything. In that case a visit, a call or a mobile top-up may mean more.`,
  },
  {
    slug: 'overseas-pakistanis-digital-services-for-family',
    title: 'Digital Services for Family in Pakistan: Overseas Guide',
    description: 'Living abroad and want to arrange streaming, data or online tools for family in Pakistan? How to pay, who should receive the login, and what to avoid.',
    more: ['raast-payments-explained', 'usdt-networks-trc20-bep20-erc20', 'esim-explained'],
    shop: { products: ['data-esim-for-non-pta-mobiles-pakistan-cd79', 'netflix-03dc'], category: 'streaming' },
    body: `
Many people working in the Gulf, the UK, Europe or North America look after the family's phone, internet and entertainment from far away. The services are digital, so distance should not matter. In practice, three things cause trouble: payment, regions and logins.

## Paying from abroad

- **Your own account in Pakistan.** If you keep a bank or wallet account at home, pay in rupees from its app. It is the simplest option.
- **A family member pays.** Send your usual remittance and ask someone to pay locally. Give them the exact amount and account title in writing.
- **USDT.** Some stores accept it. It works from any country where it is legal for you to use, but transfers cannot be reversed, so read about [networks](/blog/usdt-networks-trc20-bep20-erc20) first.

Do not share your foreign card details in a chat so that someone else can pay for you.

## Regions matter

Catalogues and prices can differ from country to country. A plan bought abroad may show a different library in Pakistan, or may not work there. Before you order, check **where the plan will be used**, not where you are paying from.

Subtitles and dubbing also matter. Ask your parents what they actually watch. A large international catalogue is wasted on someone who mainly wants dramas and news.

## Who holds the login?

Decide this at the start:

1. Use an email that you control as the recovery address.
2. Put the password in a password manager and share it with one person at home.
3. Give each family member a profile, so one person's cartoons do not fill another's list.
4. Write the renewal date in your own calendar.

## Helping parents on a call

Set up the TV or phone while you are visiting, if you can. If you cannot:

- Use a video call and ask them to point the camera at the screen.
- Send one step at a time.
- Tell them clearly that **nobody from a company will ever ask for a code by phone**. Older relatives are often targeted, and our guide to [WhatsApp and OTP scams](/blog/whatsapp-otp-scams) is worth reading together.

## Visiting Pakistan for a few weeks?

If your phone supports eSIM, a data plan can be ready before you land, and you can keep your foreign number active for bank messages. Phones brought from abroad fall under Pakistan's device registration rules for local SIM use. Those rules change, so check the current position with the Pakistan Telecommunication Authority before you travel. The basics are in [eSIM explained](/blog/esim-explained).

## Keep a simple list

One shared note with the service, the person using it, the end date and the order number saves many late-night calls. When something stops working, you will know in a minute whether it expired or broke.`,
  },
]);
