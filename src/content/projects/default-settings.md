---
title: Default Settings
date: '2026'
summary: A collective, consented dataset to measure and reduce bias in AI-generated images.
featured: 2
posterPosition: 'left center'
link:
  href: https://unbias.karmalab.tech
  label: Open the project
images:
  - {
      src: /projects/default-settings/cover.jpg,
      alt: 'Everyday, we create more images with Gen AI. These images are not neutral: a grid of near-identical AI-generated portraits',
    }
  - {
      src: /projects/default-settings/home.jpg,
      alt: The live dashboard showing people represented so far,
    }
  - {
      src: /projects/default-settings/installation.jpg,
      alt: The full-screen installation view with its QR code,
    }
  - {
      src: /projects/default-settings/about.jpg,
      alt: The about page explaining how contributions work,
    }
  - {
      src: /projects/default-settings/home-fr.jpg,
      alt: The dashboard in French,
      Paramètres par défaut,
    }
---

Generative image models now take part in how people are pictured. Their picture of society is not neutral: ask for a neutral prompt and the same faces, bodies and settings tend to come back.

_Default Settings_ (_Paramètres par défaut_ in French) is a cultural, open-source initiative started by KarmaLab. It asks whether we can **measure** this bias, collectively **build** better representation data, **adapt** open models, and measure again.

## The platform

This platform is the collecting step. People contribute their own photos, or photos of people who gave permission, describe who is visible, and a real person reviews every image before it joins the dataset. The first milestone is 10,000 people represented.

- **Upload** a photo with one to four clearly visible adults.
- **Identify** the people in it. Nothing is recognised or matched.
- **Describe** how each person is represented: age, skin tone on the Monk scale, gender, body and visible assistive devices.
- **Consent** explicitly. Public display is a separate, optional choice.
- **Human review:** a moderator checks every image before it counts.

No account is needed, contributed photos stay private, and the public site only ever shows aggregate counts.

## What we built

A website in English and French with a live public dashboard, a full-screen installation mode with a QR code for exhibitions, and moderation and admin tools. All the code is open source under the MIT license: [github.com/karmalab-tech/unbias-platform-app](https://github.com/karmalab-tech/unbias-platform-app).
