import { articles } from '../blog_types';

/** More AI guides. Evergreen: no prices, no plan limits, no brand policies. */
export const AI2 = articles('ai', [
  {
    slug: 'ai-chat-assistants-explained',
    title: 'AI Chat Assistants Explained: What They Do Well and Badly',
    description: 'A plain guide to AI chat assistants: what they are good at, where they make mistakes, and how to get useful answers from them in everyday life.',
    more: ['how-to-write-better-ai-prompts', 'how-to-fact-check-ai-answers', 'free-vs-paid-ai-tools'],
    shop: { category: 'ai-tools' },
    body: `
An AI chat assistant is a program that reads your message and writes a reply that sounds like a person. It has learned patterns from a huge amount of text, so it can explain, summarise, translate, draft and brainstorm. It does not "know" things the way a person does, and that difference explains most of its strengths and weaknesses.

## What it does well

- **Drafting:** emails, messages, outlines, product descriptions and first versions of almost any text.
- **Rewriting:** shorter, friendlier, more formal, or in simpler English.
- **Explaining:** a hard idea in plain words, or the same idea at three levels of difficulty.
- **Summarising:** long text into a few points, if you paste the text in.
- **Brainstorming:** lists of names, ideas, questions and angles you had not thought of.
- **Helping with code and formulas:** short pieces and explanations of what a line does.

## Where it goes wrong

- **It can state false things confidently.** It predicts likely words, not verified facts. Names, dates, numbers and quotes are the usual weak spots. Read [how to fact-check AI answers](/blog/how-to-fact-check-ai-answers).
- **It may not know recent events** unless the tool has a search feature.
- **It follows your wording.** A vague request gets a vague answer.
- **It is not a professional.** For medical, legal and money decisions, use it to prepare questions, not to decide.

## How to get better answers

1. Say who you are and what you want the result for.
2. Give the facts it should use. Paste them in instead of hoping it remembers.
3. Ask for a format: a table, five bullet points, a short email.
4. Say what to avoid, such as jargon or a length limit.
5. If the first answer is weak, tell it what is wrong and ask for a new version.

More examples are in our guide to [better prompts](/blog/how-to-write-better-ai-prompts).

## A good habit: treat it as a quick assistant

Imagine a fast intern who has read a lot but has no experience and never says "I'm not sure". You would give clear instructions, check the work and take responsibility for the result. That is the right attitude.

## Free or paid?

Free versions are enough for trying it out and for light daily use. Paid plans usually give more usage, newer models and extra features. Compare what you need with [free vs paid AI tools](/blog/free-vs-paid-ai-tools) before you spend.

## Keep your private data private

Do not paste passwords, ID numbers, bank details or other people's private information into a chat. See [what not to paste into AI](/blog/what-not-to-paste-into-ai).`,
  },
  {
    slug: 'what-not-to-paste-into-ai',
    title: 'What Not to Paste into an AI Tool: A Privacy Checklist',
    description: 'Know which details to keep out of AI chats, how to remove private information from text first, and which settings to check before you share work.',
    more: ['ai-chat-assistants-explained', 'how-to-keep-your-online-accounts-secure', 'free-vs-paid-ai-tools'],
    shop: { category: 'ai-tools' },
    body: `
AI tools are useful because you can give them real material to work with. That is also the risk. Whatever you type leaves your device and goes to a company's servers. Depending on the service and your settings, it may be stored, reviewed for safety or used to improve the product. Read the privacy page of the tool you use, and follow the habits below in the meantime.

## Never paste

- **Passwords, PINs, recovery codes and API keys.** There is no reason an assistant ever needs them.
- **Bank, card and ID numbers**, including photos of cards or documents.
- **Other people's private details:** medical information, addresses, phone numbers, private chats.
- **Confidential work material** unless your employer has said that the tool is approved. This includes client lists, contracts, unreleased plans and source code.
- **Anything you would not want to see on a public page.**

## Make the text safe first

You can usually get the same help with the private parts removed:

1. Replace names with labels such as "Client A" or "my manager".
2. Replace numbers with round or fake ones. "Revenue of 12,345" becomes "revenue of about X".
3. Remove email addresses, phone numbers and street addresses.
4. Paste only the section you need help with, not the whole file.

The assistant can still fix your grammar, improve the structure or find the weak argument. You put the real details back yourself.

## Check the settings

- Look for a switch such as chat history, memory or "improve the model for everyone", and decide whether you want it on.
- Use a temporary or private chat mode if the tool offers one for sensitive questions.
- Delete old chats that you no longer need.
- Remember that shared or workplace devices may keep your history.

## Be careful with files and images

Uploading a document or a photo shares everything in it, including details you did not notice, such as names in the margins or the location in a photo. Crop or blur what is not needed.

## Think about accounts too

Protect the AI account itself with a strong password and [two-factor authentication](/blog/two-factor-authentication-explained). Someone who gets into it can read your whole history.

## A quick test

Before you press send, ask: "If this appeared on a screen in front of strangers, would I be fine?" If not, remove or replace the sensitive part. The answer is nearly always still useful.`,
  },
  {
    slug: 'ai-for-resume-and-cover-letters',
    title: 'Use AI to Improve Your CV and Cover Letter, Honestly',
    description: 'How to use an AI assistant to sharpen a CV, tailor it to a job advert and write a cover letter that sounds like you, while keeping every claim true.',
    more: ['how-to-write-better-ai-prompts', 'ai-for-small-business-10-tasks', 'ai-chat-assistants-explained'],
    shop: { category: 'ai-tools' },
    body: `
AI can save hours on job applications, but only if you stay in charge. A CV full of invented achievements will collapse in the first interview. Use the assistant as an editor, not as an author of facts.

## Step 1: Gather the real material

Write down, in plain notes, what you actually did: your jobs, tasks, results, tools, projects and courses. Numbers help: how many customers, how much time you saved, how many people you trained. This is your source of truth.

## Step 2: Turn duties into achievements

Paste one job's notes (with private details removed) and ask:

"Rewrite these notes as three CV bullet points that start with a strong verb. Keep every fact, do not add numbers I did not give, and keep each under 20 words."

The last sentence matters. Without it, assistants sometimes invent figures.

## Step 3: Match the job advert

Paste the job description and your bullet points, then ask:

- Which skills in the advert do my notes already show?
- Which keywords should I use, if they are true for me?
- What is missing that I should be honest about or learn?

Many companies scan applications for words from the advert, so using their terms, where accurate, helps.

## Step 4: Draft the cover letter

Give the assistant the advert, three facts about you and a few sentences in your own words. Ask for **150 to 200 words**, a polite and direct tone and no clichés. Then rewrite parts in your own voice. Read it aloud. If you would never say a sentence, change it.

## Step 5: Check the result

- **Truth:** can you explain every line in an interview?
- **Spelling and names:** is the company name and the job title correct?
- **Length:** one page is enough for most early-career CVs.
- **Format:** simple layout, readable font, no photos or tables that confuse scanning software.

## Things to avoid

- Sending the same letter everywhere. Tailor at least the first paragraph.
- Claiming skills you do not have.
- Pasting your ID number, home address or references' private details into a chat.

## Keep a master version

Keep one long "master CV" with every job, project and result you have ever had. For each application, copy it and delete everything that does not support that particular job. The assistant can help you decide what to cut, but you should be the one who decides what stays. A short, focused CV is read to the end, while a long one is skimmed.

## Practise afterwards

Ask the assistant to act as an interviewer and ask you ten questions about your CV. Practise your answers aloud. That preparation is worth more than any polish on the page.`,
  },
  {
    slug: 'learn-a-language-with-ai',
    title: 'Learn a Language with AI: A Practical Weekly Routine',
    description: 'Use an AI assistant as a patient conversation partner and tutor. Includes prompts, a weekly plan and the limits you should know about.',
    more: ['how-to-write-better-ai-prompts', 'ai-tools-for-students', 'how-to-fact-check-ai-answers'],
    shop: { category: 'ai-tools' },
    body: `
An AI assistant never gets tired, never judges your mistakes and is available at midnight. That makes it a useful practice partner for a language, as long as you also use real sources for listening and checking.

## What AI is good for here

- Conversation practice at your level
- Explaining why a sentence is correct or wrong
- Making short stories, dialogues and quizzes from words you are learning
- Correcting your writing and showing the difference

## What it is not good for

- It can make mistakes, especially with slang, rare languages and regional differences.
- It cannot replace listening to native speakers. Use podcasts, films and songs for sound and rhythm.
- It will not push you to continue. A routine does that.

## A simple weekly plan

**Monday: vocabulary.** Give the assistant ten new words. Ask for a short story that uses all of them in simple sentences, with a translation underneath.

**Tuesday: grammar.** Pick one point, such as past tense. Ask for a three-line explanation, five examples and a five-question quiz. Answer first, then ask for corrections.

**Wednesday: writing.** Write five sentences about your day. Ask the assistant to correct them and explain each change in simple words.

**Thursday: conversation.** Say: "Be my coffee-shop waiter. Speak only in [language] at beginner level. Correct my mistakes after each answer." Practise for ten minutes.

**Friday: listening.** Watch or listen to something real. Write what you understood, and ask the assistant to compare your summary with a transcript if you have one.

**Weekend: review.** Ask for a quiz made from the mistakes of the week.

## Useful prompts

- "Explain the difference between these two words with examples."
- "Give me this sentence in a formal and an informal version."
- "Ask me questions about my hobbies, one at a time, and wait for my answer."

## Verify what matters

When something looks strange, check it in a dictionary or ask a teacher or a native speaker. Keep a notebook of rules you have confirmed. Our guide on [fact-checking AI answers](/blog/how-to-fact-check-ai-answers) gives a method.

## Choose the right level

Tell the assistant your level honestly: "complete beginner", "I can order food but not hold a conversation" or "I read well but speak slowly". If answers are too hard, say "simpler, please". If they are too easy, ask it to use longer sentences and past and future tenses. Adjusting the difficulty is the main reason a patient AI partner works better than a fixed lesson book for many people.

## Keep it up

Fifteen minutes a day beats two hours once a week. Choose a fixed time, track your streak on paper and change the topic whenever you get bored. Speaking aloud, even to yourself, makes the biggest difference.`,
  },
  {
    slug: 'ai-help-with-spreadsheets-and-formulas',
    title: 'AI Help with Spreadsheets: Formulas, Cleaning and Charts',
    description: 'How to ask an AI assistant for spreadsheet formulas, data cleaning steps and chart ideas, and how to test the result so a wrong formula does not cost you.',
    more: ['how-to-write-better-ai-prompts', 'ai-for-small-business-10-tasks', 'how-to-fact-check-ai-answers'],
    shop: { category: 'ai-tools' },
    body: `
Many people lose time in spreadsheets because they do not remember a formula or do not know which feature to use. An AI assistant can find the right formula in seconds, but only if you describe the sheet clearly. It cannot see your screen unless the tool allows you to upload it.

## Describe the sheet, not just the goal

A weak request: "Add up the sales."

A strong request: "Column A has dates, column B has the product name, column C has the amount. Rows 2 to 500 contain data. Give me a formula for total sales of the product named in cell F1 during March. I use Google Sheets."

Name the program, the columns, the first and last row and what the result should look like.

## Good uses

- **Formulas:** sums with conditions, lookups, counting duplicates, date calculations, text joins.
- **Cleaning:** removing extra spaces, fixing capital letters, splitting full names into two columns, turning text into numbers.
- **Explaining:** paste a formula that someone else wrote and ask what it does, step by step.
- **Structure:** ask how to organise a budget, stock list or attendance sheet.
- **Charts:** ask which chart type suits your data and why.

## Always test the answer

A formula can look right and still be wrong. Before you trust it:

1. Try it on five rows where you already know the answer.
2. Check an empty row, a zero and a text entry, since those cause most errors.
3. Compare the total with a manual calculation or a second method.
4. Make a copy of the sheet before you paste big changes.

## Common problems

- **Different separators.** Some versions of the program want semicolons instead of commas in formulas. Tell the assistant your regional setting if the formula is rejected.
- **Numbers stored as text.** If a sum shows zero, the numbers may be text.
- **Old function names.** Ask for the newer, simpler function when you can.

## Privacy

Do not upload a sheet that has customer names, phone numbers, salaries or bank details. Replace them with fake examples, or copy only a few rows with the sensitive columns removed. Read [what not to paste into AI](/blog/what-not-to-paste-into-ai).

## Learn as you go

Ask: "Explain this formula as if I were new to spreadsheets." After a few weeks you will recognise the patterns and need less help. Keep a sheet of formulas that worked, with a line describing each one. It becomes your own handbook.`,
  },
  {
    slug: 'ai-meeting-notes-and-summaries',
    title: 'AI for Meeting Notes, Summaries and Action Lists',
    description: 'Turn long calls, lectures and documents into short summaries and clear action lists with AI, and learn how to check them for missing or invented points.',
    more: ['ai-for-small-business-10-tasks', 'how-to-fact-check-ai-answers', 'what-not-to-paste-into-ai'],
    shop: { category: 'ai-tools' },
    body: `
Meetings produce long conversations and short memories. A good summary tool can help your team remember who agreed to do what, but it needs a clear process and a human check.

## Before the meeting

- **Ask permission** if you record or transcribe a call. In many places it is a legal or contractual requirement, and it is always polite.
- Share an **agenda** so the summary can follow it.
- Choose someone to confirm the final notes.

## Getting the text

Most meeting software can produce a transcript, and many phone apps can record and transcribe audio. If you only have notes, type them out roughly. The assistant can work from untidy text.

## A prompt that works

"Below is a meeting transcript. Produce:
1. A summary in five lines.
2. Decisions made, as a list.
3. Action items in a table with columns: task, owner, deadline.
4. Questions that were left open.
Use only information from the transcript. If an owner or deadline was not mentioned, write 'not stated'."

The last two sentences reduce guessing. Without them, assistants often fill gaps with plausible but invented details.

## Check the summary

Transcripts have mistakes, especially with names, accents and technical words. After the summary:

- Compare action items with your own notes.
- Verify numbers and dates against the source.
- Make sure no decision was missing, and no decision appears that was only discussed.
- Ask attendees to correct their own items.

## Send it quickly

A summary is most useful within a day. Send the checked version in an email or chat, with the action table at the top. Ask people to reply only if something is wrong.

## Other uses

- **Lectures and webinars:** ask for key points and a list of terms to look up.
- **Long documents:** ask for a one-page summary and the five questions the document does not answer.
- **Interviews:** ask for themes and a few exact quotes, then check the quotes against the recording.

## Keep confidential things out

Client names, financial figures and personal matters should not go into a tool that your organisation has not approved. Read our [privacy checklist](/blog/what-not-to-paste-into-ai) first and remove sensitive details when you can.

## Remember the purpose

The aim is shared understanding and follow-up. A perfect summary that nobody reads or acts on has no value, so keep it short and give every task a name next to it.`,
  },
  {
    slug: 'make-ai-writing-sound-human',
    title: 'How to Make AI-Assisted Writing Sound Like You',
    description: 'AI drafts often sound generic. Learn how to give it your voice, edit the common giveaways, and keep your writing honest and personal.',
    more: ['how-to-write-better-ai-prompts', 'ai-chat-assistants-explained', 'how-to-fact-check-ai-answers'],
    shop: { category: 'ai-tools' },
    body: `
Readers can often tell when a text was written by a machine: the sentences are smooth, the ideas are safe and nothing is specific. You can use AI to help and still sound like yourself, if you treat its output as raw material.

## Why AI text sounds generic

The assistant picks the most likely words. That produces writing that is correct and average. It also loves certain habits: opening with a grand statement, listing things in threes, ending with a neat summary and using long, formal words where a short one would do.

## Give it your voice first

1. Paste two or three samples of your own writing, such as emails or posts you like.
2. Ask it to describe your style: sentence length, tone, favourite words.
3. Then say: "Write the next draft in this style. Use short sentences. Avoid cliches."

Keep that description and paste it again next time.

## Add what only you know

The best parts of any text are things the assistant cannot invent:

- A real example from your day or your work
- A number you measured
- An opinion, including one that is a little unusual
- A short story with names removed

Write those yourself and ask the assistant to arrange them around your points.

## Edit for these giveaways

- Openings such as "In today's fast-paced world"
- Words that sound grand but say little: "unlock", "elevate", "landscape", "delve"
- Three adjectives in a row
- A closing paragraph that repeats everything you just said
- Perfectly balanced sentences, one after another

Cut them, shorten the sentences and use plain words. Vary the rhythm: a long sentence, then a short one.

## Read it aloud

If you stumble, or if you would not say it to a friend, rewrite it. Your ear catches what your eye misses.

## Stay honest

- Do not claim experience you do not have.
- Check every fact. Read [how to fact-check AI answers](/blog/how-to-fact-check-ai-answers).
- If a school, a publisher or an employer has rules about AI, follow them and say when you used it.

## A simple workflow

Outline in your own words, let the assistant draft one section at a time, then rewrite each section with your examples and cut a fifth of the words. You will finish faster than writing from nothing, and the result will still sound like a person wrote it, because one did.`,
  },
  {
    slug: 'ai-research-workflow-step-by-step',
    title: 'A Safe Research Workflow with AI, Step by Step',
    description: 'Use AI to plan and speed up research without trusting it blindly: how to find sources, check claims and write up what you learn with confidence.',
    more: ['how-to-fact-check-ai-answers', 'ai-tools-for-students', 'ai-chat-assistants-explained'],
    shop: { category: 'ai-tools' },
    body: `
AI can make research faster, but it can also hand you confident nonsense. The solution is a workflow in which the assistant helps you think and search, while the facts come from real sources you have opened yourself.

## Step 1: Define the question

Write your question in one sentence. Ask the assistant: "What are the sub-questions I need to answer to understand this?" You get a map of the topic, which is a good use of its strength.

## Step 2: Get background

Ask for a plain explanation of the main ideas and the key terms. This is only orientation. Do not copy facts from it yet. Note the words you did not know, because those are your search terms.

## Step 3: Find real sources

Use a search engine, a library, official websites, reports and academic databases. Prefer sources that name an author or an organisation, show a date and can be checked. If your AI tool has a built-in search feature, treat the links it gives as a starting list, and open each one.

## Step 4: Read and extract

Open the source. Copy the exact passage you will rely on into your notes, with the link. If a document is long, you may paste a section into the assistant and ask for a summary, then read the original section to confirm.

## Step 5: Cross-check

For every important claim, find a second independent source. Be careful about numbers: check the year, the unit and who measured it. If two sources disagree, write down both and explain why.

## Step 6: Watch for traps

- **Invented references.** AI sometimes produces book titles, quotes and links that do not exist. Never cite something you have not opened.
- **Out-of-date information.** Check dates.
- **Bias.** Ask the assistant for the strongest arguments on more than one side, then judge them against evidence.

## Step 7: Write it up

Write your own conclusion from your notes. Ask the assistant to look for gaps, unclear sentences and unsupported claims. Keep a reference list of the sources you really used.

## A short checklist

- Did I open every source?
- Are the key numbers confirmed twice?
- Have I separated facts from opinions?
- Is the conclusion something I can defend if someone asks "how do you know?"

If you can answer yes, the assistant has done what it is best at: saving you time without taking away your judgment.`,
  },
  {
    slug: 'edit-photos-with-ai-basics',
    title: 'Edit Photos with AI: Backgrounds, Cleanup and Upscaling',
    description: 'A beginner guide to AI photo tools: removing backgrounds, erasing unwanted objects, fixing old photos and enlarging images, with honest limits.',
    more: ['ai-image-prompts-for-beginners', 'canva-guide-for-beginners', 'social-media-image-sizes-and-ratios'],
    shop: { category: 'design' },
    body: `
AI has made several photo jobs that once took an expert much easier. Here is what these tools do, how to use them well and where they still fail.

## Common AI photo tools

- **Background removal:** cuts out a person or product so that you can put it on a plain or new background.
- **Object removal:** you paint over a bin, a stranger or a cable, and the tool fills the gap.
- **Upscaling:** makes a small image larger and sharper by predicting the missing detail.
- **Restoration:** reduces scratches, noise and blur in old or low-quality photos.
- **Generative fill and expand:** adds new content or extends the edges of a picture.

## Get good input

The tool can only work with what it sees.

1. Start from the **largest, sharpest** version you have, not a screenshot sent through a chat app.
2. For background removal, shoot against a plain, contrasting background with even light.
3. For product photos, keep the whole item inside the frame, with a little space around.

## A product photo routine

1. Take the photo in daylight near a window.
2. Remove the background and check the edges at 200 percent zoom, especially hair, glass and shiny edges.
3. Place the product on white or a light colour. Add a soft shadow so it does not float.
4. Resize for the place where it will be used. See our [image size guide](/blog/social-media-image-sizes-and-ratios).
5. Export as JPG for photos or PNG when you need a transparent background.

## Where AI still struggles

- Hands, text and small logos can come out distorted.
- Transparent items and fine hair often leave rough edges.
- Filled areas may repeat patterns or look blurry.
- An upscaled image can look "too smooth" if you enlarge it a lot.

## Be honest and careful

- Do not change a product photo so that it shows something the customer will not receive.
- Do not edit another person's photo in a way that misleads or embarrasses them, and get permission where it matters.
- Keep the original file. Edits should be on a copy.
- Check the tool's terms and your rights if the images are for business use.

## Privacy

Photos include faces, places and sometimes location data. Think before you upload personal pictures of children or ID documents to an online tool.

## Practise

Take five photos of the same object in different light, run them through one tool and compare. A short test teaches you more than any article.`,
  },
  {
    slug: 'ai-for-customer-support-replies',
    title: 'Using AI to Write Better Customer Support Replies',
    description: 'How a small shop can use AI to draft clear, kind support replies faster, build a library of answers and avoid the mistakes that annoy customers.',
    more: ['ai-for-small-business-10-tasks', 'whatsapp-chatbot-for-business', 'digital-product-refunds-explained'],
    shop: { category: 'ai-tools' },
    body: `
Good support keeps customers and brings recommendations. Slow or careless support loses them. AI can help you answer quickly and in a friendly tone, as long as a real person stays responsible for what is sent.

## Start with your real answers

Collect the ten questions customers ask most. For example: where is my order, how do I pay, how do I get a refund, how long does delivery take. Write the correct answer to each one yourself, including the facts that only you know: your times, policies and steps.

## Make reusable templates

Give the assistant your facts and ask:

"Write a polite reply to a customer asking [question]. Use only these facts: [facts]. Keep it under 80 words, start with the customer's name and end by offering more help. Do not promise anything that is not in the facts."

Save the best versions in a notes file or a quick-reply tool. Keep a separate version for apologies.

## Adapt each reply

A template is a starting point. Before you send:

- Read the customer's message again and answer **their** question first.
- Add their order number or product name.
- Remove anything that does not apply.

## Tone tips

- Start with understanding: "I can see why that is frustrating."
- Be specific about what happens next and when.
- Avoid corporate phrases such as "we apologise for any inconvenience".
- Never blame the customer. Explain, then help.

## Handling angry messages

Paste the message (with personal details removed) and ask: "Summarise what this customer is upset about, and suggest a calm reply that fixes the problem if it is our mistake." Then use your own judgment. If it is a refund situation, follow your policy. Our guide to [refunds for digital products](/blog/digital-product-refunds-explained) can help you write one.

## What AI must not do

- **Invent policies, delivery times or discounts.** A wrong promise costs more than a slow answer.
- **Handle payments or account changes alone.** A person must verify these.
- **Replace the customer's name or details with guesses.**

## Be open about automation

If you use a chatbot, say that it is automatic and make it easy to reach a person. See [chatbots for business](/blog/whatsapp-chatbot-for-business).

## Measure and improve

Each week, look at the questions you could not answer quickly and add them to your library. Track how long customers wait. Faster, clearer answers are one of the cheapest ways to increase repeat orders.`,
  },
]);
