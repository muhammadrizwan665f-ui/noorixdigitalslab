import { articles } from '../blog_types';

export const STREAMING = articles('streaming', [
  {
    slug: 'internet-speed-for-streaming-hd-4k',
    title: 'What Internet Speed Do You Need for HD and 4K?',
    description: 'How many Mbps you need for HD and 4K streaming, how to add up a whole household, and how to test the speed your TV really gets.',
    more: ['stop-video-buffering', 'streaming-data-usage-guide', '4k-hdr-and-screen-resolution-explained'],
    shop: { category: 'streaming' },
    body: `
You need less speed than most adverts suggest, but you need it **at the TV**, not at the router. Here are figures you can plan with.

## Speed for one screen

- **SD (480p):** around 1 to 3 Mbps
- **HD (720p):** around 3 Mbps
- **Full HD (1080p):** around 5 Mbps
- **4K Ultra HD:** around 15 to 25 Mbps

Each service compresses video in its own way, so treat these as rules of thumb and check the help page of the service you use.

## Add up the house

Speed is shared. Write down what happens at 9 pm, not at noon.

Example: one 4K film on the TV (25), one Full HD show on a tablet (5), a video call (4) and two phones scrolling through videos (3 each) makes **40 Mbps**. Add about a quarter as spare room for updates and backups, and a 50 Mbps line is comfortable. A 20 Mbps line would struggle, even though 20 is more than 5.

## Test it properly

1. Connect to the same Wi-Fi as your TV and stand next to it.
2. Run a speed test in the browser or an app. If your TV has a browser or a network test in its settings, use that.
3. Repeat it in the evening, when the area is busy.
4. Compare the result with the speed you pay for.

If the speed is good next to the router but poor next to the TV, a faster package will not help. Your Wi-Fi is the problem.

## Look at more than Mbps

- **Stability:** a steady 8 Mbps is better for video than a line that jumps between 2 and 40.
- **Wi-Fi band:** 5 GHz is faster at short range. 2.4 GHz passes through walls better but is often crowded.
- **Data limits:** some packages slow down after a certain amount. See our [data usage figures](/blog/streaming-data-usage-guide).

## Do you need 4K at all?

On a phone, no. On a small TV across the room, you will hardly notice. On a large screen that you sit close to, yes. Check that your TV, your streaming device **and** your plan all support 4K, because the lowest of the three decides what you see.

## Quick answer

For one or two people in Full HD, 10 to 20 stable Mbps is fine. For a family with a 4K TV, look for 50 or more. Before paying for an upgrade, try the free fixes in [how to stop video buffering](/blog/stop-video-buffering).`,
  },
  {
    slug: 'stop-video-buffering',
    title: 'Video Keeps Buffering? 9 Fixes in the Right Order',
    description: 'Work through these buffering fixes from the quickest to the most involved, and find out whether the app, the Wi-Fi or the internet provider is to blame.',
    more: ['internet-speed-for-streaming-hd-4k', 'watch-streaming-on-any-tv', 'streaming-data-usage-guide'],
    shop: { category: 'streaming' },
    body: `
Buffering means the video plays faster than it arrives. The cause can be the app, the device, the Wi-Fi or the line outside your house. Go through the list in order and stop when it works.

## Find out where the problem is

Play a video from a **different** service on the same device. Then play the first video on your **phone using mobile data**.

- Only one app buffers: go to fixes 1 to 3.
- Everything on that TV buffers, but the phone is fine: go to fixes 4 to 7.
- Every device on your Wi-Fi buffers: go to fixes 6 to 9.

## Quick fixes for the app

1. **Close the app fully and open it again.** On a TV, unplug it for 30 seconds. Many TVs only sleep when you press the power button.
2. **Lower the quality by one step.** If Full HD plays smoothly and 4K does not, you have found a speed problem, not a broken app.
3. **Update the app and clear its cache.** Old versions on smart TVs are a very common cause.

## Fixes for the Wi-Fi

4. **Move the router into the open.** Not behind the TV, not inside a cabinet, not on the floor.
5. **Use the 5 GHz network** if the TV is in the same room or the next one.
6. **Restart the router.** Wait until all lights are normal before testing.
7. **Use a network cable for the TV.** One cheap cable solves more buffering than any setting.

## Fixes for the line

8. **Pause the hidden users.** Cloud backup, game downloads and phone updates can fill the line without anyone noticing.
9. **Test at a quiet hour.** If it is perfect at 7 am and bad at 9 pm every day, the area is congested. Send your provider speed test screenshots from both times.

## Does a VPN help or hurt?

Usually a VPN makes video a little slower, because the traffic takes a longer route. Turn it off and compare. In rare cases, when a provider slows down a certain type of traffic, it can help. If you need the VPN on, choose the server closest to you.

## Going out? Prepare instead

Many services let you download episodes on a phone or tablet. Download on Wi-Fi before a journey and watch without any connection. Check that the title opens in flight mode before you leave.

## If nothing helps

Write down the device, the app, the time and the speed test result, then contact the right party: the provider for a slow line, the app's support for a single failing title, or the store you bought from if the error message mentions your account or too many screens.`,
  },
  {
    slug: 'streaming-data-usage-guide',
    title: 'How Much Mobile Data Does Streaming Use?',
    description: 'Simple figures for the data used by video and music at each quality level, a formula to work out any show, and settings that cut the total.',
    more: ['internet-speed-for-streaming-hd-4k', 'music-streaming-quality-explained', 'esim-explained'],
    shop: { products: ['data-esim-for-non-pta-mobiles-pakistan-cd79', 'spotify-premium-79f9', 'youtube-premium-4bcc'] },
    body: `
If your mobile package runs out before the month does, video is almost always the reason. You can calculate it yourself with one formula.

## The formula

**Mbps × 0.45 = GB per hour**

A stream of 5 Mbps running for an hour uses about 2.25 GB. That is the whole calculation: megabits per second, divided by 8 to get megabytes, multiplied by 3,600 seconds.

## Typical video use per hour

- Low quality at about 0.7 Mbps: **0.3 GB**
- SD at about 1.5 Mbps: **0.7 GB**
- HD at about 3 Mbps: **1.35 GB**
- Full HD at about 5 Mbps: **2.25 GB**
- 4K at about 15 Mbps: **6.75 GB**

Services often use less than this in quiet scenes, so your real figure may be lower.

## Music is much lighter

- Normal quality, 96 kbps: about **43 MB** per hour
- High quality, 160 kbps: about **72 MB** per hour
- Very high quality, 320 kbps: about **144 MB** per hour

An hour of Full HD video uses as much data as roughly 15 hours of very high quality music.

## A real month

You watch one 45-minute episode a day in HD on the bus: 0.75 × 1.35 × 30 = about **30 GB**. The same habit in SD needs about 16 GB. Download the episodes on home Wi-Fi and it needs almost nothing.

## Settings that help

1. Open the video app's settings and choose the **data saver** option for mobile networks.
2. Turn on "download on Wi-Fi only".
3. Turn off autoplay. The next episode starts even when you have fallen asleep.
4. In social apps, stop videos from playing automatically on mobile data. Short clips add up faster than films, because you never notice them.
5. Set a data warning in your phone's network settings, at about 80% of your package.

## See who is eating your data

- **Android:** Settings, then Network or Connections, then Data usage.
- **iPhone:** Settings, then Mobile Data, and scroll down to the app list.

Look at the top three apps. Changing one setting in each usually does more than buying a bigger package.

## Travelling

Roaming is where small mistakes become expensive. Download films, music and offline maps before you leave, turn off data roaming on your home SIM, and use a local or travel data plan. If your phone supports it, [an eSIM](/blog/esim-explained) lets you do this without changing the plastic SIM.`,
  },
  {
    slug: 'watch-streaming-on-any-tv',
    title: 'How to Watch Streaming Services on Any TV',
    description: 'Smart TV, old TV or hotel TV: five ways to get streaming apps on the big screen, from built-in apps and casting to a simple HDMI cable.',
    more: ['stop-video-buffering', '4k-hdr-and-screen-resolution-explained', 'choose-a-streaming-service-for-your-family'],
    shop: { category: 'streaming' },
    body: `
You do not need a new TV. If it has an HDMI port, there is a way. Choose the first option on this list that fits what you own.

## 1. The app on your smart TV

Open the TV's app store and search for the service. If it is missing, the TV may be too old for the current version. Update the TV software first, then look again. If it still does not appear, use option 2 instead of buying a new set.

## 2. A streaming stick or box

A small device plugs into HDMI and gives the TV a new set of apps. It is the best fix for an old or slow smart TV. Check three things before buying:

- it supports the services you use, officially
- it matches your TV (a 4K stick is wasted on a Full HD TV)
- it has a power adapter, because the USB port of some TVs is too weak

Avoid unbranded boxes that arrive "fully loaded" with free channels. They often carry pirated content, receive no security updates and share your home network.

## 3. Cast from your phone

If the phone and TV are on the same Wi-Fi, look for the cast icon in the video app. The TV then plays the video itself, so you can lock your phone or take a call. This is better than screen mirroring, which sends everything on your phone, including your messages.

## 4. A laptop and an HDMI cable

Old-fashioned and reliable. Connect the cable, choose the HDMI input on the TV, and open the service in a browser. No picture? Press the Windows key and P, then choose Duplicate. If the sound still comes from the laptop, change the output device in the sound settings.

## 5. A games console

PlayStation and Xbox consoles have the main streaming apps. If you own one, you may already have the best streaming device in the house.

## Logging in without pain

Typing a long password with a TV remote is slow. Most apps show a **code or a QR** on the TV. Open the address on your phone, enter the code, and you are signed in. If your service sends a one-time code, have the phone or email that receives it next to you.

## On holiday or in a rented flat

1. Use your own stick or an HDMI cable when possible.
2. If you sign in on a TV that is not yours, sign out before you leave.
3. Forgot? Open your account on the web and use "sign out of all devices".

## Still not working?

- Black screen but sound: the HDMI cable or port is often to blame. Try another one.
- "Too many people are using this account": your plan's screen limit is reached. Read about [access types](/blog/shared-private-or-own-account-subscriptions).
- Constant pauses: follow our [buffering checklist](/blog/stop-video-buffering).`,
  },
  {
    slug: 'choose-a-streaming-service-for-your-family',
    title: 'How to Choose a Streaming Service for Your Family',
    description: 'Stop paying for services nobody opens. A simple scoring method to pick the right streaming service for your household, plus a rotation plan that saves money.',
    more: ['shared-private-or-own-account-subscriptions', 'watch-streaming-on-any-tv', 'monthly-vs-yearly-subscription-plans'],
    shop: { products: ['netflix-03dc', 'prime-video-single-private-screen-486b', 'hbo-max-1-month-1425', 'paramount-plus-1-month-0f7e'], category: 'streaming' },
    body: `
Most families choose a service because of one show, then keep paying long after it ends. Choosing by household instead of by title is cheaper and leads to fewer arguments.

## Step 1: Ask, do not guess

Ask each person for **three** things they really watched last month. Not what they would like to watch one day. Write the answers down. You will usually find that one type of content appears again and again.

## Step 2: Score each service

Give 0, 1 or 2 points for each question:

1. Does it have at least one title from every person's list?
2. Does it offer the languages and subtitles you need?
3. Does it work on the device you use most?
4. Are there enough screens for the busiest hour of your evening?
5. Does it have proper child profiles?
6. Can you afford it without cancelling something you use more?

Twelve is perfect. Anything below seven is a service you will forget about in two months.

## Step 3: Count the screens honestly

A couple can live with one or two screens. A family of five with teenagers cannot. If the plan is too small, someone will be thrown out during the last ten minutes of a film. Check the number on the plan itself, because different plans of the same service have different limits.

## Step 4: Rotate instead of collecting

You do not need every service at the same time. Try this:

- **Months 1 and 2:** service A. Watch everything on your list.
- **Month 3:** let it end and start service B.
- **Month 5:** go back to A, which now has new titles.

Rotation works well with monthly plans. A yearly plan is better only for the one service your family uses every week.

## For children

- Create a child profile and set the age level yourself. Do not trust the default.
- Put a PIN on the adult profiles.
- Turn off autoplay, so an episode has an end.
- Look at the watch history once a week. It is the quickest way to know what they have found.

## For parents and grandparents

A huge catalogue can be tiring. Add their favourites to the list on their profile, and show them only that row. Turn on subtitles in their language and make the text larger.

## One-minute summary

Choose the service that has something for everyone, on the device you use, with enough screens. Start with one month. Extend only after you see that people really open it.`,
  },
  {
    slug: 'beginners-guide-to-watching-anime',
    title: 'New to Anime? A Beginner Guide to Getting Started',
    description: 'Sub or dub, seasons, arcs, filler and films: the words and choices that confuse new anime viewers, with a simple plan for finding a first series you enjoy.',
    more: ['choose-a-streaming-service-for-your-family', 'streaming-data-usage-guide', 'watch-streaming-on-any-tv'],
    shop: { products: ['crunchyroll-cee5'], category: 'streaming' },
    body: `
Anime is not a genre. It is animation from Japan, and it includes comedy, crime, sport, romance, horror and quiet stories about everyday life. If you once watched ten minutes and did not like it, you may only have met the wrong type.

## Start with what you already enjoy

- **Crime and mind games:** look for psychological thriller or mystery.
- **Sport:** there are series about volleyball, football, basketball and cycling, and you do not need to know the rules.
- **Fantasy adventures:** look for adventure or "isekai", where someone is transported to another world.
- **Light and calm:** look for "slice of life".
- **Big action:** "shonen" is the usual starting point.

## Choose something short

Long-running series can have hundreds of episodes. For your first try, pick a finished story with **12 to 26 episodes**, or a film. You will see a full beginning and end within a week or two.

## Use the three-episode rule

The first episode has to introduce a whole world, so it can be slow. Watch three. If you do not care about any character by then, move on without guilt.

## Sub or dub?

**Sub** means the original Japanese voices with subtitles. **Dub** means voices in another language.

- Choose sub if you like original performances and can read quickly.
- Choose dub if you watch while eating, cooking or on a small screen.

Neither is the "right" way. New episodes often arrive subbed first, and the dub follows later.

## Words you will meet

- **Season or cour:** a block of about 12 or 13 episodes, matching three months of broadcast.
- **Arc:** one storyline inside a longer series.
- **Filler:** episodes that do not come from the original comic. Fans publish lists if you want to skip them.
- **OVA:** a special episode released outside the normal broadcast.
- **Manga:** the comic. Many series are based on one and may stop before the story ends.

## Check the age rating

Animation does not mean "for children". Some series contain strong violence or adult themes. Look at the rating before you put it on in the living room, and use a child profile for younger viewers.

## Watching it legally

An official service pays the studios, has proper subtitles and does not fill your device with pop-ups. Free pirate sites are a common source of harmful downloads and fake "update your player" messages. If the budget is tight, subscribe for one month and watch a list you prepared in advance.

## Your first week

1. Choose one short series in a genre you already like.
2. Watch three episodes.
3. Liked it? Finish it before starting a second one.
4. Look up what else the same studio or author made. That is usually a better guide than any top-ten list.`,
  },
  {
    slug: 'music-streaming-quality-explained',
    title: 'Music Streaming Quality Explained: Kbps to Lossless',
    description: 'What kbps and lossless mean, when you can hear the difference, how Bluetooth changes it, and the best music settings for Wi-Fi, mobile data and downloads.',
    more: ['streaming-data-usage-guide', 'giving-a-digital-subscription-as-a-gift', 'monthly-vs-yearly-subscription-plans'],
    shop: { products: ['spotify-premium-79f9', 'youtube-premium-4bcc'] },
    body: `
Your music app has a quality setting that most people never open. The right choice depends less on your ears and more on your headphones and your data package.

## What kbps means

Kbps is how much information is used for each second of music. A higher number keeps more detail and uses more data.

- **Around 24 to 96 kbps:** fine for speech and podcasts, thin for music.
- **Around 160 kbps:** good for most people on a phone.
- **Around 320 kbps:** very hard to tell from the original in normal conditions.
- **Lossless:** nothing is thrown away. Files are several times larger.

## Can you hear the difference?

Try it honestly. Choose a song you know well, with cymbals or a quiet voice. Play it at low quality, then at the highest. Listen for a "watery" sound in the cymbals. Now ask a friend to switch the setting without telling you which one is playing. If you cannot guess correctly eight times out of ten, use the smaller setting and save the data.

## Your headphones set the limit

- **Small Bluetooth speaker or basic earbuds:** 160 kbps is enough.
- **Good wired headphones in a quiet room:** use the highest setting.
- **Bluetooth:** sound is compressed again on its way to the headphones. Lossless over ordinary Bluetooth is not truly lossless.
- **Bus, gym or street:** noise hides far more detail than compression does.

## Settings that make sense

1. **Mobile data:** normal or high.
2. **Wi-Fi:** very high.
3. **Downloads:** very high, on Wi-Fi only, if you have the space.
4. **Volume levelling:** on, so that one song is not louder than the next.
5. **Equaliser:** leave it flat at first. Heavy bass settings often cause more damage than low quality.

## Storage for downloads

At 320 kbps a four-minute song needs a little under 10 MB. A hundred songs need about 1 GB. If your phone is always full, keep one playlist for travelling and replace it each month.

## Look after your hearing

Better quality tempts people to turn it up. Keep the volume at a level where you can still hear someone speak to you, and take breaks. If your ears ring after listening, it was too loud.

## Free or paid?

Free plans normally include adverts and limit skipping or downloads. If you listen for ten minutes a day, free is fine. If music plays through your whole working day or your commute has no signal, downloads alone can make a paid plan worth it.`,
  },
  {
    slug: '4k-hdr-and-screen-resolution-explained',
    title: '4K, HDR and Resolution Explained in Plain Words',
    description: 'What 1080p, 4K, HDR and refresh rate really change, how screen size and distance matter, and why your 4K TV may still be showing you ordinary HD.',
    more: ['internet-speed-for-streaming-hd-4k', 'watch-streaming-on-any-tv', 'stop-video-buffering'],
    shop: { category: 'streaming' },
    body: `
TV boxes are covered in letters. Only a few of them change what you see on the sofa.

## Resolution: how many dots

- **HD, 720p:** about 0.9 million dots
- **Full HD, 1080p:** about 2 million
- **4K, 2160p:** about 8.3 million

4K has four times as many dots as Full HD. You see the benefit only if the screen is large or close.

## A distance rule you can use

For a 55-inch TV, 4K is clearly visible from about 1.5 metres. At 3 metres, most people cannot separate it from a good Full HD picture. If your sofa is far away and your TV is small, a better screen matters more than more dots.

## HDR: how bright and how dark

HDR allows brighter highlights and more colour in the same scene: a sunset, a candle in a dark room, headlights at night. On a good screen, people notice HDR more than 4K. On a cheap screen that is not bright enough, "HDR" can look darker than the normal picture. If that happens, turn it off.

## Refresh rate: how smooth

Films are recorded at 24 pictures per second. A 60 Hz screen is enough for them. A 120 Hz screen helps with fast games and sport. If films look strangely smooth, like a soap opera, turn off motion smoothing in the picture settings.

## Why your 4K TV is not showing 4K

Every link in the chain must support it:

1. **The title** must exist in 4K.
2. **Your plan** must include 4K.
3. **The device or app** must support it. Some web browsers stay at lower quality.
4. **The connection** must be fast enough. See [speed for HD and 4K](/blog/internet-speed-for-streaming-hd-4k).
5. **The HDMI cable and port** must be able to carry it. On some TVs only one or two ports can.

If one link fails, the service quietly lowers the picture. Many apps show the current quality in the playback information.

## Upscaling is not a trick

A 4K TV has to fill its screen even with HD video, so it creates the missing dots by calculation. A good TV does this well. That is why a clean HD stream can look better than a poor 4K one.

## Three settings to change today

- Set the picture mode to **Movie, Cinema or Filmmaker**. The shop mode is too blue and too bright.
- Turn **sharpness** down. High sharpness adds lines that are not in the film.
- Turn off **energy saving** while watching films, because it dims the screen.

## What to pay for

Buy a 4K plan if you have a large 4K screen and the speed for it. Watching on a phone, a tablet or an older TV? Save the money. A Full HD plan will look the same.`,
  },
]);
