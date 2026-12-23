---
title: 'Software I can throw away'
description: 'I built my own exam app in two days, learned Firebase by asking it dumb questions, and started thinking about software the way I think about plastic.'
pubDate: '2026-12-23'
tags: ['ownership', 'firebase']
draft: false
---

Most of us study for an exam with whatever is already out there. A practice site, a PDF, someone's flashcards. That's reasonable. Nobody writes an app to pass a test.

I'm studying for the Claude certifications, and I'd been making my own practice tests with Claude. They were good, but they lived in a browser tab on my computer. Some of them saved my progress only in the browser I'd used. I wanted them on my phone.

So on a Tuesday afternoon I asked how to turn them into an app. Fifty minutes later I'd created my first account in it. Claude wrote the code. I asked questions, clicked through a few consoles and complained about the icon.

## I won't share it

Two minutes into the project, I typed this:

> i won't propogate this app so relax i just want to install it locally

I meant it. No iPhone version, no store, no website. One Android phone, mine.

The next day it had a website, a sign-up page, a screen where I approve accounts, and its own domain. I didn't plan any of that. Each step was small enough that saying no felt sillier than saying yes. Someone asked for a "Show password" button, and I realized the app I wasn't going to share had a user.

I wrote about this before with [my aircon remote](/log/own-your-software/). That one replaced a bad app. This one didn't replace anything. It exists because making it cost less than putting up with a browser tab.

## Learning Firebase backwards

I'd never used Firebase. Normally I'd start with a tutorial, build their to-do list and get to my own idea a week later. This time I had a working app first and the questions came after. Here are some of them, as I typed them:

- "is firebase free?"
- "how does firebase works? and why i didn't need to register anything"
- "so it's in the apk definition how the conection to firestore?"

That last one is where it clicked. Yes, the address of my database is sitting inside the app, where anyone can read it. I assumed that was a mistake. It isn't. The address only says *where* the data is. A short file of rules on Google's side decides who can touch it. This is the first one I had:

```
match /users/{uid}/{document=**} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

In plain words: you can read and write your own progress, and nobody else's. I'd been picturing a server in the middle doing that check. There's no server of mine at all.

When Claude's first explainer stayed too high up, I said so, and got a better one.

**Example prompt:**

> Explain how sync works in the app we just built, as a one-page artifact. Follow one answer from my tap to my other device. Show me the real rule that protects it, and what would happen if that rule was missing.

**Use this for:** a database you've never used · a login flow you inherited · anything that works and you can't say why

## Complaining as design

I can't draw an icon. I can tell you when I don't like one. It took about 45 minutes and several rounds, with feedback like "those are creepy ngl" and "these are generic af".

![Four app icon ideas on a dark background: a woven line pattern, the number 720 in orange, a ring of colored rays, and a holographic sticker with the letter E](/examples/software-i-can-throw-away/icons.png)

*Part of one round I turned down. The app was still called Exam Prep.*

The look went the same way. The first version worked, and it looked like a generic dashboard. I asked for ten styles, sent them back for braver ones, and kept the simplest.

![Two phone screens side by side. The first is a dark dashboard full of cards. The second shows one large colored circle with a score of 93 and a single Review button](/examples/software-i-can-throw-away/looks.png)

*Before and after. The numbers are sample data, not my score.*

## Made to be thrown away

The part I keep thinking about isn't the app. It's everything I made on the way and never opened again.

Before building the approval screen, I had Claude make a clickable preview of it. I tried it, said "build it", and that preview was done. The ten styles were a page I looked at once. There's also a page with a single Publish button that sends new questions to the app, and I'm the only person who will ever see it.

A few years ago each of those would have been a ticket, and the ticket would have lost to something more important. Now they're closer to a paper cup. You use it, it did its job, you let it go.

That's why I keep comparing it to plastic. When making a cup took real work, you kept the cup and looked after it. Then cups got so cheap that keeping one became a choice. I think internal tools are heading the same way: the small dashboard for one migration, the sign-up form for one event. Built for a week, by the person who needs it, and gone after.

**Example prompt:**

> I need a page I'll use once, to compare these three options and pick one. Keep it to one file with no login and no database. Tell me when it's safe to delete.

**Use this for:** choosing between designs · cleaning up one messy spreadsheet · a checklist for a launch · trying an idea before anyone commits to it

## Where the comparison breaks

Every analogy breaks somewhere, and this one breaks in two places.

Plastic is cheap because you make a million of the same thing. One mold, a million cups. This is cheap even when you make *one*, for one person. That's the part I don't think we've seen before.

The other place is less fun. Plastic doesn't go away when you're done with it, and we're still finding out what that costs. A forgotten tool can be the same. If it has a login, someone's email is in it. If it has a key, the key still works.

A throwaway page with no data in it is a paper cup. An app with other people's accounts isn't, and Aced stopped being disposable the day it got its second user.

So that's my line for now. If it holds nobody's data, throw it away freely. If it does, it's real software, and you owe it some care.

## Questions I get

**Did you write any of the code?** No. I decided what it should do, tested it on my phone and reported what was broken. One bug hid some of the answer options, which is a bad bug for a quiz.

**What did it cost?** Not counting Claude, the domain name. Firebase has been free at this size.

**Do you really own it, if it runs on Google's servers?** Not completely. I tried to point the password reset email at my own page, and Firebase refused. I had to write to their support, and I'm still waiting. My questions and my code are mine. The login is a rental.

**Should everyone build their own exam app?** No. If a practice site works for you, use it and go study. I'll admit I spent two days building a study app instead of studying.

## The real reason

I learned more about Firebase in two days of wanting something than I would have from a tutorial, because every question was about my own app. The app might not outlive the exam. I'm fine with that, because what I learned will.

I hope you build something small this week, and I hope you feel free to delete it.
