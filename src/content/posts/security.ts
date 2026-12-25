import { articles } from '../blog_types';

export const SECURITY = articles('security', [
  {
    slug: 'what-a-vpn-does-and-does-not-do',
    title: 'What a VPN Does, and What It Does Not Do',
    description: 'A clear explanation of how a VPN works, what it hides and from whom, five things it cannot protect you from, and how to choose one for daily use.',
    more: ['public-wifi-safety', 'two-factor-authentication-explained', 'how-to-keep-your-online-accounts-secure'],
    shop: { products: ['nord-vpn-c831', 'express-vpn-2448', 'tunnel-bear-vpn-2bd2'], category: 'vpn' },
    body: `
Adverts for VPNs promise total safety. The truth is less exciting and still useful: a VPN moves your trust from the network you are on to the VPN company.

## How it works

Normally your phone talks to websites through your Wi-Fi and your internet provider. With a VPN, it first creates an encrypted tunnel to a VPN server. The server then visits the website for you.

- The **network owner and provider** see that you use a VPN, but not which sites you open.
- The **website** sees the VPN server's address, not yours.
- The **VPN company** is in the middle, so its honesty matters.

## What it is good for

- using Wi-Fi in hotels, airports and cafés
- keeping your browsing private from the network owner
- connecting to your company's systems, when your employer provides the VPN
- a stable address for tools that ask for one

## What it does not do

1. **It does not make you anonymous.** If you sign in to an account, that service knows who you are.
2. **It does not stop phishing.** A fake bank page is just as fake through a VPN.
3. **It does not remove viruses.**
4. **It does not make weak passwords strong.**
5. **It does not make illegal things legal.**

## Will it slow my internet?

A little, because your traffic takes a longer route. A nearby server and a modern protocol keep the loss small. If video starts to pause, try the closest country, or switch the VPN off for that app if your VPN allows it.

## Is a free VPN fine?

Running servers costs money. If you do not pay, ask who does. Some well-known companies offer a limited free plan, and that is reasonable. An unknown app with no company name, a vague privacy policy and permission to read your contacts is worse than having no VPN.

## How to choose

- a clear statement about **what is logged**, ideally checked by an independent auditor
- apps for all your devices
- a **kill switch**, which blocks traffic if the tunnel drops
- servers near the places you use
- enough devices for your household

## Know the local rules

VPN rules differ by country. Some require registration for certain uses, and others restrict them. Streaming services, banks and games may also have terms about VPN use. Check the rules where you live and where you travel.

## Do you need one at home?

For ordinary browsing on your own secure Wi-Fi, most websites are already encrypted, so the benefit is privacy from your provider rather than protection from thieves. Travellers, remote workers and regular users of public Wi-Fi gain the most.`,
  },
  {
    slug: 'public-wifi-safety',
    title: 'Is Public Wi-Fi Safe? What to Do Before You Connect',
    description: 'Real risks of café, hotel and airport Wi-Fi, which old fears are outdated, and a 60-second routine that protects your accounts when you connect.',
    more: ['what-a-vpn-does-and-does-not-do', 'two-factor-authentication-explained', 'whatsapp-otp-scams'],
    shop: { category: 'vpn' },
    body: `
You may have heard that anyone in a café can read everything you type. That was closer to the truth fifteen years ago. Today most websites and apps are encrypted, and the risks have changed.

## What is still risky

- **Fake networks.** Anyone can name a hotspot "Airport Free WiFi".
- **Fake login pages.** The page that asks for your email and password "to get online" may simply be collecting them.
- **Open sharing.** A laptop that shares its folders at home may share them in the café as well.
- **Pop-ups.** "Your phone is infected, install this" is always a trap.
- **People behind you.** Someone reading your PIN over your shoulder needs no hacking at all.

## The 60-second routine

### Before you connect
1. Ask the staff for the exact network name.
2. Prefer a network with a password over an open one.
3. Update your phone at home, not on the café's network.

### When you connect
4. If a page asks you to register, use an email address you do not mind losing, and **never your usual password**.
5. On a laptop, choose **Public network** when Windows asks.
6. Turn on your VPN, if you have one.

### When you leave
7. Tell the phone to **forget** the network, so it does not reconnect later without asking.

## Banking on public Wi-Fi

Your bank's app encrypts its connection, so it is much safer than people think. Even so, mobile data is the better choice for money. It takes two taps to switch, and it removes the question.

## Never ignore this warning

If the browser says the connection is not private or the certificate is invalid, stop. On public Wi-Fi, this can mean that something stands between you and the website. Do not press "continue anyway". Change to mobile data and try again.

## Your own hotspot

A phone hotspot is often the best answer for working outside. Give it a long password, and do not use your own name as the network name. Watch your data, because laptops download updates in the background. Our [data guide](/blog/streaming-data-usage-guide) helps you estimate usage.

## Shared computers

In a hotel lobby or library, assume that everything you type can be recorded. Look up a map or print a ticket, but do not sign in to email or a bank. If you had no choice, change that password from your own device the same day.

## The one habit that matters most

Protect the accounts, not only the connection. With [two-factor authentication](/blog/two-factor-authentication-explained) on your email and wallet apps, a stolen password alone is not enough to get in.`,
  },
  {
    slug: 'two-factor-authentication-explained',
    title: 'Two-Factor Authentication: Set It Up the Right Way',
    description: 'What two-factor authentication is, whether SMS, an app or a passkey is best, which accounts to protect first, and how to avoid locking yourself out.',
    more: ['how-to-keep-your-online-accounts-secure', 'whatsapp-otp-scams', 'public-wifi-safety'],
    shop: { category: 'vpn' },
    body: `
Passwords leak. It happens to careful people too, because the leak is often on the company's side. Two-factor authentication, or 2FA, means that a leaked password is not enough.

## The idea

You prove who you are with two different things:

- something you **know**: a password
- something you **have**: your phone or a security key

A thief in another country may have the first. They rarely have the second.

## The four common types

1. **SMS code.** Better than nothing and works on any phone. The weakness is that a criminal can sometimes take over your number by tricking the mobile company.
2. **Authenticator app.** It creates a new code every 30 seconds, even without a connection. Stronger than SMS and free.
3. **Prompt on your phone.** You press Yes or No. Convenient, but never press Yes unless you are signing in yourself at that moment.
4. **Passkey or security key.** It works only on the real website, so a fake page cannot use it. This is the strongest option. Use it where it is offered.

## Protect accounts in this order

1. **Your main email.** Whoever controls it can reset everything else.
2. **Bank, wallet and crypto accounts.**
3. **WhatsApp.** Turn on two-step verification in its settings and choose a PIN.
4. **Social media, especially business pages.**
5. **Cloud storage with your photos and documents.**

Doing the first one takes three minutes and gives you most of the benefit.

## Do not lock yourself out

This is where people have bad experiences. Before you finish:

- **Save the backup codes.** Print them or write them down, and keep them with your important papers. Do not keep them only on the same phone.
- **Add a second method** or a second device.
- **Check the recovery email and phone number.** Many people still have a number they stopped using years ago.
- **Before changing phones,** move the authenticator to the new one first. Then erase the old phone.

## If someone asks for your code

A code is for you to type into the site **you** opened. No bank, store or friend needs it. If somebody asks for one, a break-in is happening right now. Do not answer, and change your password. See how these messages look in [WhatsApp and OTP scams](/blog/whatsapp-otp-scams).

## A code arrived that I did not request

Someone probably has your password and has been stopped at the second step. Do not panic: 2FA did its job. Go to the site yourself, change the password to a new one that you do not use anywhere else, and sign out of all other devices.

## Shared accounts

If you use a subscription where another person receives the code, agree in advance how you will get it, and use only official messages from your seller. For your own private accounts, never let anybody else be the one who receives the codes.`,
  },
  {
    slug: 'whatsapp-otp-scams',
    title: 'WhatsApp and OTP Scams: How to Recognise Them',
    description: 'Hacked friends, fake bank calls, parcel fees and job offers: how common WhatsApp and OTP scams work, warning signs, and what to do in the first hour.',
    more: ['two-factor-authentication-explained', 'how-to-spot-a-fake-online-store', 'fake-payment-screenshots'],
    body: `
These scams do not break into your phone. They persuade you to open the door. Once you know the patterns, most of them look very similar.

## The code trick

A friend writes: "I sent you a 6-digit code by mistake, please forward it." The code is the one that signs in to **your** WhatsApp. The message really comes from your friend's account, because it was stolen in the same way an hour ago.

**Rule:** a code sent to your phone is never meant for anybody else.

## The bank call

Someone says he is from your bank, the wallet company or the State Bank. He knows your name and perhaps part of your ID number. Your account will be blocked today unless you "verify" with a PIN or OTP.

**Rule:** hang up. Call the number printed on your card or shown in the official app. Real staff do not need your PIN, and they do not mind if you call back.

## "Send money, I am in trouble"

The message comes from a relative's name and photo, sometimes from a new number. It is urgent, and they cannot talk. Voices can be imitated now, so even a voice note is not proof.

**Rule:** make a normal phone call to the old number, or ask a question only that person can answer.

## Parcel, prize and job messages

- "Your parcel is held. Pay a small fee here."
- "You have won a lucky draw." You never entered one.
- "Earn daily by liking videos." First they pay you a little, then you must deposit money to unlock more.

**Rule:** nobody pays you to press Like, and no prize needs a fee first.

## "Scan this to receive your payment"

This one targets people who sell second-hand goods. Scanning a payment code and entering your PIN sends money **away** from you. Receiving money never needs your PIN.

## Five signs that appear in almost all of them

1. It is urgent.
2. It is secret. "Do not tell your family or the bank."
3. It asks for a code, a PIN or a deposit.
4. The name looks right but the number is new.
5. They become angry or very friendly when you ask questions.

## The first hour if it happens to you

- **Money sent:** call your bank or wallet immediately and ask them to trace and hold it. Have the transaction ID ready.
- **WhatsApp taken:** install WhatsApp again and register your number. When you enter the new code, the other person is signed out. Then set up two-step verification.
- **PIN shared:** change it and ask for the account to be blocked for a while.
- **Tell your contacts** by a normal call or on another app, so that nobody sends money in your name.
- **Keep the evidence** and report it to the national cybercrime agency.

## Teach one person

Read this with your parents or a younger cousin, and agree on a **family word** for real emergencies. Being tricked is not a sign of stupidity. These people do it all day, and shame is what keeps victims silent.`,
  },
]);

export const MOBILE = articles('mobile', [
  {
    slug: 'esim-explained',
    title: 'eSIM Explained: How It Works and How to Set It Up',
    description: 'What an eSIM is, how to check if your phone supports it, how to install a data eSIM before travelling, and the mistakes that leave you without internet.',
    more: ['streaming-data-usage-guide', 'overseas-pakistanis-digital-services-for-family', 'public-wifi-safety'],
    shop: { products: ['data-esim-for-non-pta-mobiles-pakistan-cd79'] },
    body: `
An eSIM is a SIM without the plastic. The chip is already inside your phone, and you load a mobile plan onto it by scanning a code. For travellers it means having data the moment you land.

## Does your phone support it?

- **Check in the dialler:** dial *#06#. If you see an **EID** number, your phone has an eSIM chip.
- **iPhone:** look in Settings, then Mobile Service, for "Add eSIM".
- **Android:** look in Settings, then Network or SIM, for "Add eSIM" or "Download a SIM".

The same model can differ by country, so check your actual phone and not only the model name. The phone must also be **unlocked**, meaning not tied to one operator.

## Data-only or full plan?

- **Data-only eSIM:** internet, but no phone number. WhatsApp keeps working with your old number. Most travel plans are this type.
- **Full eSIM:** calls, SMS and data with a number, normally from an operator in that country and with ID registration.

If you need a local number to receive codes, a data-only plan will not give you one.

## Set it up in the right order

1. Connect to good Wi-Fi. You need internet to install it.
2. Open the QR code on **another screen**, or use the "enter details manually" option.
3. Scan it from the Add eSIM menu.
4. Give it a clear name, such as "Travel".
5. Set the travel eSIM for **mobile data** and keep your home SIM for calls and SMS.
6. Turn **data roaming on for the travel eSIM** and **off for your home SIM**.

Step 6 is the one people get wrong. A travel plan often needs roaming switched on, while your home SIM on roaming can create a painful bill.

## When does the plan start?

Some plans begin when you install them, others when they first connect in the destination. Read this before you scan, especially with a 3-day or 7-day plan.

## Mistakes to avoid

- **Deleting the eSIM to fix a problem.** Many codes work only once. Restart the phone first.
- **Waiting until you land.** Without internet, you cannot install it.
- **Choosing by gigabytes alone.** 10 GB for 7 days is a different product from 10 GB for 30 days.
- **Changing phones during the trip.** Moving an eSIM may need a new code.

## No internet after setup?

Check in this order: the eSIM is switched on, it is selected for data, roaming is on, the APN matches the instructions, then restart. If nothing helps, choose the network manually from the list.

## A note on phones in Pakistan

Phones brought into Pakistan are subject to device registration with the Pakistan Telecommunication Authority, and an unregistered phone can lose local network service after a period. A visitor's data plan is not a replacement for registration. Check PTA's official site for the current rules that apply to visitors and residents.

How much data do you need? Our [usage figures](/blog/streaming-data-usage-guide) help you choose.`,
  },
  {
    slug: 'buy-pubg-uc-safely',
    title: 'How to Buy PUBG UC Safely Without Losing Money',
    description: 'Find your player ID, check the region, avoid UC scams and know which offers can get an account banned. A safety checklist for players and parents.',
    more: ['how-to-spot-a-fake-online-store', 'two-factor-authentication-explained', 'giving-a-digital-subscription-as-a-gift'],
    shop: { products: ['pubg-uc-global-region-6411'], category: 'other' },
    body: `
UC, or Unknown Cash, is the paid currency in PUBG Mobile. Because it has real value, it attracts scams. A few checks protect both your money and your account.

## What you need to give a seller

**Your player ID. Nothing else.** It is the long number on your profile page in the game. A top-up to your ID never needs:

- your password
- a login code
- access to your Facebook, Google or email account

If a seller asks to log in to your account, choose another seller. You could lose the account, not only the UC.

## Copy the ID, then compare the name

One wrong digit sends the UC to another player, and it usually cannot be brought back. Tap the copy icon next to the ID in your profile. After pasting it, check the player name if the order page shows it. Send the seller the name as well as the number.

## Check the region

PUBG Mobile has separate versions for some countries, and UC for one version may not work in another. Look at which version you installed, then compare it with the region on the product page. When you are unsure, ask before you pay.

## Offers to stay away from

- **"Free UC generator".** They do not exist. The page collects passwords or makes you complete endless surveys.
- **A price far below everyone else.** Some very cheap UC is bought with stolen cards. When the payment is reversed, the publisher can take the UC back or punish the account.
- **"Send first, I will add double."** You will not hear from them again.
- **Modified game files.** They break the rules and can put harmful software on your phone.

## The official route

You can always buy inside the game or in the publisher's official store. That is the reference point. Compare any reseller's price with it, and use a reseller for a good reason, such as a local payment method.

## Before you order from anyone

1. Take a screenshot of your current UC balance.
2. Read how delivery works and how long it takes.
3. Buy the smallest pack first.
4. Keep the order number.
5. After delivery, restart the game and check the balance.

## If it does not arrive

Restart the game, then check that the ID on the order matches yours. Contact the seller with your order number and both screenshots. Do not place a second order while the first is open.

## For parents

UC is real money. Before you agree, set a monthly amount together with your child. Remove saved cards from the phone, or require a password for each purchase. Explain one rule clearly: nobody in a game chat ever needs a password or a code, not even a friend from the squad.`,
  },
]);
