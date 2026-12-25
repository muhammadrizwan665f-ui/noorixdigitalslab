/**
 * Short, original introductions for the standard B-MART categories. They are only a fallback: when a category has its own
 * description saved in the database (Admin), that description is used instead. They describe the kind of product in general
 * terms and make no claims about prices, brands or partnerships.
 */
export const CATEGORY_COPY: Record<string, { intro: string; tips: string[]; faq?: [question: string, answer: string][] }> = {
  'ai-tools': {
    intro: 'AI tools and AI subscriptions help with writing, research, design, coding and everyday study or office work. This category lists AI plans and tools you can buy, with the plan length, price and delivery type shown on each product page.',
    tips: ['Check which plan or tier is included and for how long.', 'Read whether the product is activated on your own account or supplied as a ready account.', 'Keep your order number so support can find your purchase quickly.'],
    faq: [
      ["Will the AI plan be on my own email?", "It depends on the plan. Some are activated on your own email or sent as a redeem link, and others are a shared or ready-made account. The plan name and product page say which one you are buying."],
      ["What is the difference between a shared and a private AI plan?", "A shared plan is used by several people, costs less and suits light use. A private plan is only for you, so your chats and files stay separate. Choose private for client work or study notes."],
      ["Do credits and tokens run out?", "Yes. Image and video tools use up credits with every result, so check how many are included and for how many days before you order."],
    ],
  },
  streaming: {
    intro: 'Streaming subscriptions give you access to films, series, music or live entertainment for a fixed period. Each product page here shows the available plans, the duration, the price and how the subscription is delivered.',
    tips: ['Compare plan durations before you choose, not just the price.', 'Check how many screens or profiles the plan covers, if the product page states it.', 'Follow the activation steps given after your order and do not share your login with others.'],
    faq: [
      ["Do I get a full account or one screen?", "Most plans are for one private screen or profile. Some products also offer a full account with more screens at a higher price. Read the plan name before you order."],
      ["Can I use one plan on several devices?", "Only if the product page says so. Many plans are for one device at a time, and changing the password or profile can end the warranty."],
      ["What happens if the plan stops working?", "Open a support ticket from your order or message us on WhatsApp with your order number. Replacement depends on the warranty written on the product page."],
    ],
  },
  software: {
    intro: 'Software and productivity products cover office tools, utilities and licences used for work, study and freelancing. Open a product to see its plans, what the licence covers and how it is delivered.',
    tips: ['Check the licence period and the number of devices, if listed.', 'Make sure the product suits your operating system before buying.', 'Save any licence key or login details in a safe place after delivery.'],
  },
  'video-editing': {
    intro: 'Video editing tools for creating clips, reels and longer videos. Compare the plans listed for each tool and check the delivery type before you order.',
    tips: ['Look at the plan length and what is included.', 'Confirm whether the tool is activated on your account or supplied with a login.', 'Contact support before ordering if you are unsure which plan you need.'],
    faq: [
      ["Should I take the shared or the private plan?", "A shared plan is fine for trying the paid features on one device. Take the private plan if you edit every week or want to keep your projects in your own account."],
      ["Will my projects stay after the plan ends?", "Projects saved on your own device normally stay there, but paid effects may be locked when you export. Keep finished videos and copies of important projects outside the app."],
    ],
  },
  design: {
    intro: 'Design and graphics tools for social media posts, presentations, branding and photo work. Each listing shows its plans, prices and how the product is delivered.',
    tips: ['Compare plan durations and what each plan includes.', 'Read the product terms before ordering.', 'Keep your order number and delivery details after purchase.'],
    faq: [
      ["Do I need to give my password?", "No. Plans that work by invitation only need the email address of your own account. Never send your password in a chat or an order form."],
      ["What happens to my designs when the plan ends?", "Your designs stay in your own account. You may not be able to use premium elements or tools until you have a paid plan again."],
    ],
  },
  vpn: {
    intro: 'VPN and privacy tools protect your connection on public networks and help keep browsing private. Check each product page for the plan length, price and delivery type.',
    tips: ['Check how long the plan runs and on how many devices it can be used, if stated.', 'Use a service in line with the laws and the terms of the platforms you use.', 'Never share your account details with others.'],
    faq: [
      ["How many devices can I use?", "The product page shows the limit. Several of our VPN plans are for a single device."],
      ["Is it legal to use a VPN?", "The rules differ by country, and some countries restrict or require registration for certain uses. Check the rules where you live and follow the terms of the services you use."],
    ],
  },
  social: {
    intro: 'Social media digital services for creators and businesses. Read each product description carefully, because the delivery details and the information we need from you can differ between services.',
    tips: ['Provide only the details the order form asks for, and never your password unless the product page explicitly requires it.', 'Read the terms and refund information shown on the product page.', 'Contact support if anything is unclear before you pay.'],
    faq: [
      ["Do you guarantee followers, sales or views?", "No, and nobody honestly can. We do the work described on the product page, such as planning, design, posting or running campaigns, and share what was done."],
      ["Do I have to share my password?", "For pages and ad accounts, access can be given through the platform's own partner or role settings. This is safer than sharing a password, and you can remove it at any time."],
      ["What do you need from me to start?", "Your business name, what you sell, your location or delivery area, your logo and photos if you have them, and one person who can answer questions."],
    ],
  },
  accounts: {
    intro: 'Digital accounts supplied as ready-to-use logins. The product page explains what is included, how it is delivered and which terms apply.',
    tips: ['Read what the account includes and for how long.', 'Change or secure the login details as the delivery message advises.', 'Check the refund information on the product page before ordering.'],
  },
  hosting: {
    intro: 'Website and hosting products such as domains, hosting plans and related services. Each listing shows the plans, prices and what you need to provide for setup.',
    tips: ['Check the plan period and what is included.', 'Have your domain or setup details ready if the order form asks for them.', 'Ask support before ordering if you need a specific setup.'],
    faq: [
      ["Is a domain included?", "Some plans include a domain for the first year and others do not. The plan name shows which one you are choosing."],
      ["Can I host more than one website?", "Check the plan on the product page. Remember that all sites on one plan share the same storage and resources."],
    ],
  },
  other: {
    intro: 'Other digital products and services that do not fit the main categories. Open a product to see its plans, prices and how it is delivered.',
    tips: ['Read the product description and terms first.', 'Check the delivery type shown on the page.', 'Contact support if you need more information before ordering.'],
  },
};
export const GENERIC_CATEGORY_INTRO = (name: string) => `Browse ${name} on B-MART. Each product page shows the available plans, the price, whether the item is in stock and how it is delivered.`;
