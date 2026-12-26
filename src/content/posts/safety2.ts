import { articles } from '../blog_types';

/** More evergreen safety guides. No prices, no brand policies, nothing that can go out of date. */
export const SAFETY2 = articles('security', [
  {
    slug: 'strong-password-you-can-remember',
    title: 'How to Make a Strong Password You Can Actually Remember',
    description: 'Length beats complexity. Learn the passphrase method, what to avoid and how to keep a different password for every account without going mad.',
    more: ['password-managers-explained', 'two-factor-authentication-explained', 'how-to-keep-your-online-accounts-secure'],
    shop: { category: 'vpn' },
    body: `
A strong password is not one full of symbols. It is one that is **long**, **unique** and **not about you**. Computers that guess passwords are fast with short ones and hopeless against long ones.

## The passphrase method

Pick four or five unrelated words and join them. For example: *lamp river biscuit orbit window*. It is easy to picture, easy to type and far harder to crack than *P@ssw0rd1!*, even though the second looks cleverer.

- Use **at least 14 characters** for important accounts.
- Choose words at random. A line from a song or a famous saying is guessable.
- Add a number or symbol only if a site forces you to.

## What to avoid

- Names, birthdays, phone numbers and car plates. They can be found on social media.
- Keyboard patterns such as *qwerty* or *123456*.
- Small changes to an old password, like *Summer2025* then *Summer2026*.
- **Reusing the same password.** When one site leaks it, attackers try it everywhere else.

## One password per account

You cannot remember fifty passphrases, and you should not try. Memorise a few strong ones for the accounts that matter most:

1. Your **main email**, because it can reset everything else.
2. Your **password manager**, if you use one.
3. Your **phone or computer** login.

Everything else can live in a [password manager](/blog/password-managers-explained) with random passwords you never see.

## Test yourself

Ask three questions about each password:

- Could someone who knows me guess it in ten tries?
- Have I used it on another site?
- Is it shorter than twelve characters?

If the answer to any is yes, change it. Start with your email.

## Add a second lock

A strong password can still be stolen by a fake page. Turn on [two-factor authentication](/blog/two-factor-authentication-explained) wherever it is offered, so a stolen password alone is not enough.

## Check how you are doing

Once a year, spend ten minutes on a password review. Sign in to your email, bank and main shopping accounts, and change any password that you have used for more than two years or that you typed on someone else's device. If a service tells you that a password has appeared in a leak, change it that day. Keep a short paper list of which accounts hold your money, which hold your identity and which are just for fun, and protect them in that order. This small habit does more for your safety than any clever trick.

## Never share it

No genuine company, shop or support agent will ask for your password. If someone does, even politely, it is a scam. Change the password at once if you have given it away. If you have used it in other places, change those too.`,
  },
  {
    slug: 'password-managers-explained',
    title: 'Password Managers Explained: Are They Safe and Worth It?',
    description: 'What a password manager does, why it is safer than memory or a notes file, and how to set one up in an afternoon without locking yourself out.',
    more: ['strong-password-you-can-remember', 'two-factor-authentication-explained', 'recovery-codes-and-backup-options'],
    shop: { category: 'vpn' },
    body: `
A password manager is an app that stores your passwords in an encrypted vault. You unlock the vault with **one strong master password**, and the app fills in the rest for you.

## Why people use them

- It creates a long, random password for every site, so a leak at one shop does not open your other accounts.
- It fills passwords only on the real address of a site. If a fake page copies a bank's look, the manager will not recognise the address and will not fill anything. That is a useful warning.
- You stop typing passwords on shared or public computers.

## Is putting everything in one place risky?

It sounds risky, but the alternative is worse. Most people reuse passwords or keep them in a chat with themselves. The vault is encrypted, which means that even the company that stores it cannot read it without your master password. The real weak point is your master password, so make it a good [passphrase](/blog/strong-password-you-can-remember) and never reuse it.

## Setting one up

1. Choose a manager from a well-known provider, or the one built into your phone or browser if you only want something simple.
2. Create the master password and write it on paper. Keep the paper somewhere safe at home.
3. Turn on [two-factor authentication](/blog/two-factor-authentication-explained) for the vault.
4. Save your **recovery code** (see [recovery codes and backups](/blog/recovery-codes-and-backup-options)).
5. Add your most important accounts first: email, then money, then shopping, then everything else.
6. When the manager offers to change a weak or reused password, say yes.

## Built-in or separate?

Browser and phone managers are free and convenient, and they work well if you stay in one ecosystem. A separate manager is better if you use several devices and browsers, or want to share a login with family safely.

## Habits that matter

- Do not store the master password on the same device in a plain file.
- Lock the vault when you leave your computer.
- Review the list twice a year and delete accounts you no longer use.

## Sharing with family

Some managers let you share a single login, such as a streaming or utility account, without sending the password in a chat. The other person sees only what you share, and you can stop sharing at any time. This is much safer than pasting a password into a message that stays in the chat history for years. Agree who is responsible for the account, and change the password when someone leaves the household or the arrangement.

A manager will not protect you if you hand a code to a scammer, but it removes the most common cause of hacked accounts, which is a reused password.`,
  },
  {
    slug: 'recognise-phishing-emails-and-messages',
    title: 'How to Recognise Phishing Emails, Texts and Messages',
    description: 'The signs of a phishing message, what scammers want you to do, and a simple three-step check before you click a link or open an attachment.',
    more: ['whatsapp-otp-scams', 'how-to-spot-a-fake-online-store', 'how-to-keep-your-online-accounts-secure'],
    shop: { category: 'vpn' },
    body: `
Phishing is a message that pretends to be from someone you trust, such as a bank, a delivery company or a shop, so that you hand over a password, a code or money. It arrives by email, SMS, WhatsApp, social media and phone calls.

## What phishing messages have in common

- **Pressure.** Your account will be closed, a parcel will be returned, you have only one hour.
- **A request for something private:** a password, an OTP, a card number or a photo of an ID.
- **A link that is not quite right.** The name looks familiar but has an extra word, a changed letter or a strange ending.
- **A general greeting** such as "Dear customer" when a real company would know your name.
- **Rewards that are too good:** a prize you did not enter for, a refund you did not expect.

Not every phishing message has spelling mistakes. Good ones look perfect, so judge the request, not the grammar.

## The three-step check

1. **Stop.** Urgency is the scammer's main tool. A real problem can wait five minutes.
2. **Go around the message.** Do not use its link or phone number. Open the official app or type the website address yourself and check your account there.
3. **Ask someone.** Show it to a family member or a friend. A second pair of eyes catches a lot.

## Checking a link without opening it

On a computer, hover over the link to see the real address at the bottom of the browser. On a phone, press and hold the link to preview it. Look at the part just before the first single slash: that is the real owner of the page. *shop.example.com* belongs to example.com, but *example.com.login-check.net* belongs to login-check.net.

## Attachments

Do not open files you did not expect, especially archives, installers or documents that ask you to "enable editing". Even a message from a friend may be from a hacked account, so ask them on another channel.

## If you clicked

- Do not enter anything on the page. Close it.
- If you did type a password, change it right away and on every site where you used it.
- Turn on [two-factor authentication](/blog/two-factor-authentication-explained).
- If you shared card or bank details, call your bank using the number on the back of your card.

Report the message as phishing in your email or chat app. It helps protect other people too.`,
  },
  {
    slug: 'what-to-do-after-a-data-breach',
    title: 'What to Do After a Data Breach: A Calm Step-by-Step Plan',
    description: 'A company you use has been breached. Here is what that means, which accounts to secure first and how to watch for follow-up scams.',
    more: ['strong-password-you-can-remember', 'recognise-phishing-emails-and-messages', 'two-factor-authentication-explained'],
    shop: { category: 'vpn' },
    body: `
You get an email saying a company you use has had a data breach. It feels alarming, but a clear order of action makes it manageable.

## What a breach means

Someone got into the company's systems and copied information. It might be only email addresses, or it might include names, phone numbers, hashed passwords or order history. The company should say which. A breach does not mean that your bank account has been emptied. It means some of your details are now in the hands of people who may try to use them.

## Do these in order

1. **Change the password** for that service. Use a new, long one that you have never used anywhere else.
2. **Change it everywhere you reused it.** Attackers try leaked passwords on email, social media and shops. Start with your email, then money, then the rest.
3. **Turn on two-factor authentication** on the breached account and on your email. See [how it works](/blog/two-factor-authentication-explained).
4. **Check what was exposed.** If payment details were included, tell your bank and ask about a replacement card.
5. **Sign out of all devices** from the account's security settings, if it has that option.

## Expect follow-up scams

After a breach, scammers send messages that mention the real company and sometimes real details about you. They may offer a refund or "compensation", or ask you to confirm your account. Treat every message with suspicion and use the [three-step check](/blog/recognise-phishing-emails-and-messages). The company will never ask for your password.

## Checking whether you are affected

Reputable breach-notification websites let you type in an email address and see whether it appears in known leaks. Use one from a well-known organisation, and never enter a password on such a site.

## Reduce the damage next time

- Use a different password per account, with a [password manager](/blog/password-managers-explained) if needed.
- Give each service only the details it needs. If a form does not require your birthday, leave it out.
- Delete accounts you no longer use. Data that is not stored cannot leak.
- Use an email address just for shopping and sign-ups, so that your main one stays cleaner.

## When to worry more

If a leaked item is something you cannot change, such as an ID number, watch for misuse and report any suspicious activity to the relevant authority. Most breaches, however, are handled by changing passwords and staying alert.`,
  },
  {
    slug: 'what-the-padlock-in-your-browser-means',
    title: 'What the Browser Padlock Means (and What It Does Not)',
    description: 'HTTPS and the padlock protect your connection, not the honesty of the site. Learn what they prove, what they do not, and what else to check before paying.',
    more: ['how-to-spot-a-fake-online-store', 'safe-online-shopping-checklist', 'public-wifi-safety'],
    shop: { category: 'vpn' },
    body: `
Most people were told to "look for the padlock". It is good advice, but only half of the picture. Here is what the padlock actually tells you.

## What HTTPS does

When a site address begins with **https://**, the connection between your browser and the site is encrypted. Someone on the same Wi-Fi network cannot read what you send, such as a password or a card number, and the data cannot be changed on the way. The padlock icon, or a similar symbol, shows that this is switched on.

## What it does not tell you

- **That the owner is honest.** Anyone can get an HTTPS certificate for a website, including scammers. A fake shop can show a padlock too.
- **That the site is the one you meant.** A page called *bank-login-secure.example* can be fully encrypted and still be a copy built to steal your details.
- **That the products are real, or that your order will arrive.**

The padlock answers "Is my connection private?" It does not answer "Can I trust the seller?"

## What to check instead

1. **The exact address.** Read it from the first character to the first single slash. That part names the real owner.
2. **How you arrived.** If you came from an unexpected message, type the address yourself.
3. **The business behind it.** Look for a working support channel, clear terms, a refund policy and consistent contact details. Our [guide to fake shops](/blog/how-to-spot-a-fake-online-store) lists more signs.
4. **How you are asked to pay.** Be careful with sellers who only accept a transfer to a personal account and refuse everything else.

## When there is no padlock

If a browser warns that a page is "not secure", do not type passwords or payment details there. For ordinary reading it is not a danger, but on a page with a login or a payment form it is a clear sign to leave.

## Certificate warnings

A full-page warning that the certificate is invalid or has expired means the browser cannot confirm that the site is who it claims to be. Do not click through to continue on a site where you use an account. Check that your phone or computer date is correct, try another network, and if the warning stays, contact the site by another route.

## Public networks

HTTPS protects most of what you do on a café Wi-Fi, but not everything. See our guide to [public Wi-Fi safety](/blog/public-wifi-safety) for sensible habits.`,
  },
  {
    slug: 'secure-your-email-account-first',
    title: 'Secure Your Email First: The Account That Unlocks Everything',
    description: 'Your email can reset almost every other password you have. Here is a ten-minute checklist to lock down your email account properly.',
    more: ['strong-password-you-can-remember', 'recovery-codes-and-backup-options', 'two-factor-authentication-explained'],
    shop: { category: 'vpn' },
    body: `
When you click "Forgot password" on a shop, a social network or a bank, the reset link goes to your **email**. Whoever controls your email can take over nearly everything else. That makes it the most valuable account you own, and the first one to protect.

## The ten-minute checklist

1. **Use a unique, long password** that appears nowhere else. A [passphrase](/blog/strong-password-you-can-remember) works well.
2. **Turn on two-factor authentication.** Prefer an authenticator app or a security key over SMS codes. See [two-factor explained](/blog/two-factor-authentication-explained).
3. **Update your recovery options.** Check the phone number and backup email on the account. Remove old ones you no longer control.
4. **Save your backup codes** and keep them offline. More in [recovery codes and backups](/blog/recovery-codes-and-backup-options).
5. **Review signed-in devices.** Sign out any you do not recognise.
6. **Review connected apps.** Remove third-party apps and extensions that you no longer use.
7. **Check forwarding and filters.** Attackers sometimes add a rule that quietly forwards your mail to them or hides security alerts. Delete any rule you did not create.

## Why the extra steps matter

A good password can still be stolen by a fake login page. The second factor stops a thief who has your password. Recovery details matter because a hacker with access to an old phone number can use it to reset yours. The forwarding check is a quiet one, but it is a common way to keep access after a password change.

## Keep two email addresses

Use one private address for banks, work and important accounts, and a second for shops, newsletters and trials. When the second one ends up on a spam list or in a breach, the damage stays small.

## Warning signs

- Security alerts for logins you did not make
- Mail you did not send in your sent folder
- Password reset emails that you did not request

If you see any of these, change your password at once, sign out everywhere and read our guide on [recovering a hacked account](/blog/recover-a-hacked-online-account).

## A monthly habit

Put a reminder in your calendar for the first day of each month. Open your email's security page, glance at the list of devices and recent sign-ins, and close anything unfamiliar. It takes two minutes, and it is the easiest way to notice a problem early instead of after money or messages have gone missing.

## Your phone counts

If your phone has no screen lock, anyone who picks it up can open your email. Set a PIN or biometric lock, and keep the phone updated.`,
  },
  {
    slug: 'recovery-codes-and-backup-options',
    title: 'Recovery Codes and Backup Options: Do Not Get Locked Out',
    description: 'Two-factor protection is only useful if you can still get in when your phone is lost. Learn how to store backup codes and set up safe recovery.',
    more: ['two-factor-authentication-explained', 'password-managers-explained', 'secure-your-email-account-first'],
    shop: { category: 'vpn' },
    body: `
Security settings protect you from thieves, but they can also lock **you** out. If you lose your phone, you may lose the app that makes your login codes. A little preparation now saves days of trouble later.

## What recovery options exist

- **Backup codes:** a list of one-time codes that you can use instead of the app or SMS.
- **A recovery email or phone number:** where a reset link or code can be sent.
- **A second device:** another phone or tablet that is already signed in.
- **A security key:** a small physical device. Many people register two and keep one in a safe place.

## Backup codes: how to keep them

When you turn on two-factor authentication, most services show a set of codes. Do not just close the page.

1. Save or print the codes right away.
2. Store them **offline**: on paper in a drawer, or in an encrypted vault.
3. Do not keep them in a screenshot in your gallery, in an email to yourself or in a plain note on the same phone.
4. After you use one, it stops working. Generate a fresh set when you are low.

## Move to a new phone carefully

Before you wipe or sell your old phone:

- Transfer your authenticator app accounts using its export feature, or set up each service again on the new phone.
- Test one login on the new device **before** resetting the old one.
- Update your phone number on important accounts.

## Keep recovery details current

Once a year, check the recovery email and number on your main email, your Apple or Google account, and your bank. An old number that has been given to someone else is a real risk.

## Test your recovery before you need it

Once everything is set up, try one recovery route on purpose, for example by signing in with a backup code on a spare browser. You will learn whether the code works and where the steps are, while you are calm and not locked out in a hurry.

## A paper emergency sheet

Write down which accounts are most important, where the backup codes are kept and who can help if something happens to you. Keep it with your important documents. A trusted family member should know where it is, even if they cannot use it.

## If you are already locked out

Use the service's official recovery form, answer the questions as accurately as you can and be patient. Do not pay anyone who offers to "get your account back". Many of them are scammers targeting people in exactly this situation.`,
  },
  {
    slug: 'sim-swap-and-phone-number-safety',
    title: 'SIM Swap Scams and Protecting Your Phone Number',
    description: 'How criminals take over a phone number to read SMS codes, the warning signs, and the steps that make your number a weaker target.',
    more: ['whatsapp-otp-scams', 'two-factor-authentication-explained', 'recovery-codes-and-backup-options'],
    shop: { category: 'vpn' },
    body: `
Many accounts send a code by SMS to prove that it is really you. A **SIM swap** is when a criminal gets your phone number moved to a SIM card that they control. After that, the codes go to them.

## How it happens

- They collect personal details about you from leaks, social media or earlier scams.
- They call your mobile operator, or visit a shop, pretending to be you and say that the SIM was lost.
- Sometimes an insider is bribed, or the attacker tricks you into sharing a code that confirms the move.
- Your own SIM stops working and theirs starts receiving your calls and messages.

## Warning signs

- Your phone suddenly has **no signal** in a place where it normally works, and Wi-Fi does not fix it.
- You receive messages about a SIM change or number transfer that you did not request.
- You are logged out of accounts, or get password-reset messages that you did not ask for.

If you see these, borrow a phone and call your operator immediately. Then secure your email and your banking apps.

## How to reduce the risk

1. **Move away from SMS codes** on important accounts. Use an authenticator app or a security key instead. See [two-factor explained](/blog/two-factor-authentication-explained).
2. **Ask your operator about extra protection**, such as a PIN or password that must be given before any SIM change.
3. **Keep personal details private.** Do not post your full birth date, address or ID details publicly.
4. **Do not share verification codes** with anyone. Read the [OTP scams guide](/blog/whatsapp-otp-scams).
5. **Lock your SIM** with a PIN so that a stolen phone cannot be used with it.
6. **Use a separate email** for recovery that is not tied to the same phone number.

## Talk to the family

Older relatives are often targeted by callers who claim to be from the mobile company. Tell them that the operator will never ask for a code that arrives by SMS, and that they can always hang up and call the official number themselves.

## Phone number is not an identity

Many services treat your number like a password, but it can change hands. When you stop using a number, remove it from your accounts first. When you get a new number, expect it to have belonged to someone else, and update your recovery settings.

## If you were swapped

Ask the operator to restore your SIM and block the other one, change the passwords of your email, bank and social accounts, check your bank for unknown transactions, and read our guide to [recovering a hacked account](/blog/recover-a-hacked-online-account).`,
  },
  {
    slug: 'safe-online-shopping-checklist',
    title: 'A 12-Point Checklist for Safe Online Shopping',
    description: 'Run through twelve quick checks before you pay on an unfamiliar website, from the address and policies to payment method and proof of purchase.',
    more: ['how-to-spot-a-fake-online-store', 'what-the-padlock-in-your-browser-means', 'fake-payment-screenshots'],
    shop: { category: 'streaming' },
    body: `
Buying online is convenient, and most of it goes well. A short routine catches the cases that do not. Run through these twelve checks when you meet a new shop.

## Before you choose the shop

1. **Read the address carefully.** Look for tricks like an extra word or a swapped letter.
2. **Find the seller's details.** A real business shows how to contact it: a working email, a support form or a chat, and clear terms.
3. **Read the refund and delivery policy.** Vague or missing policies are a warning.
4. **Search for the shop's name** together with words like "complaint" or "scam", and judge the results with care. A few unhappy customers are normal. A pattern is not.
5. **Be wary of prices that are far below everyone else's.** If every other seller charges more, ask yourself why this one does not.

## Before you pay

6. **Check the page is encrypted,** but remember [what the padlock does not prove](/blog/what-the-padlock-in-your-browser-means).
7. **Look at the payment options.** A shop that only accepts a transfer to a personal account is riskier than one with several methods.
8. **Start small.** With a new seller, try a low-value order first.
9. **Read the product page** for what exactly you get, how long it lasts and how it is delivered.
10. **Never share an OTP or a password** with a seller, however convincing the reason.

## After you pay

11. **Keep proof:** the order number, the receipt, the transaction ID and any chat messages.
12. **Check delivery promptly,** and report a problem the same day, with those proofs.

## Digital goods need extra thought

Digital items such as subscriptions, software and gift codes can be delivered in minutes, which also means there is nothing to send back. Check how delivery works and what happens if something does not work. Our guide on [buying software licences safely](/blog/how-to-buy-software-licences-safely) goes deeper.

## If something feels wrong

Stop. You can always walk away, and a legitimate seller will not mind a question. Scammers push you to hurry. When in doubt, ask a friend, or compare with a seller you already know.

## Keep a record

For any purchase that matters, save a PDF or screenshot of the product page before you pay. If the description changes later or the seller disputes what was promised, you will have proof of what you agreed to. Store these files in one folder with the receipt.

## Teach the family

Share this list with relatives who are new to online shopping. Elderly relatives and young people are common targets, and a printed checklist near the computer works better than you would think.`,
  },
  {
    slug: 'recover-a-hacked-online-account',
    title: 'How to Recover a Hacked Account and Stop It Happening Again',
    description: 'Lost access to an email, social or shopping account? Follow this order of steps to regain control, limit the damage and close the doors.',
    more: ['secure-your-email-account-first', 'recovery-codes-and-backup-options', 'what-to-do-after-a-data-breach'],
    shop: { category: 'vpn' },
    body: `
Finding that you cannot log in, or that your account has posted things you did not write, is stressful. Work through the steps in order and stay calm.

## Step 1: Check it really is a hack

Common signs are a changed password, a changed email or phone number on the account, messages sent that you did not write, and login alerts from places you have never been. If you simply forgot the password, use the normal reset.

## Step 2: Try to get in

- Use the **Forgot password** link and the recovery options you set up.
- Use the official **hacked account** page of the service. Search for it by name and open it through the service's own website or app, not from an ad or a message.
- If the attacker changed the recovery email, look in your own email for a message saying so. Many services send a "was this you?" email with a link to undo the change. Act on it quickly.

## Step 3: Secure everything connected

1. Change the password of your **email** first, then of any account that used the same password.
2. Turn on [two-factor authentication](/blog/two-factor-authentication-explained).
3. Sign out of all sessions and remove unknown devices and apps.
4. Check email rules for forwarding or hiding. See the [email checklist](/blog/secure-your-email-account-first).

## Step 4: Limit the harm

- Tell friends and contacts not to click links sent from your account.
- Look at payment methods, saved cards and recent orders. Contact your bank about anything unfamiliar.
- If the account is linked to a business page or an advertising account, check who has admin rights.

## Step 5: Find the cause

Think about how it happened. Did you click a link in a message? Reuse a password? Install something unusual? Run a scan on your device with a trusted security tool and update the system. If the device is infected, a new password will be stolen again.

## Beware of "recovery services"

People who offer to get your account back for a fee, or ask for your password to "test" it, are often the second wave of the same scam. Only use the official recovery routes.

## Keep notes of what happened

Write down the date, what you noticed and the steps you took. If you need to contact the service, your bank or the authorities, a clear timeline helps them help you and speeds up the case.

## Make recovery easier next time

Keep your [recovery codes](/blog/recovery-codes-and-backup-options) offline, keep your recovery details up to date and store your passwords in a [password manager](/blog/password-managers-explained).`,
  },
]);
