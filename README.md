# Melukote.net

A lightweight, responsive, SEO-friendly static website for Melukote, including a dedicated, source-noted history page. The home page pairs a full-bleed hillscape hero and clear mobile quick links with a forest-green, warm-stone and terracotta palette. It uses plain HTML, CSS and JavaScript and can be hosted on GitHub Pages without a server or build step.

## Set up the contact options

`site-config.js` is configured with the site contact number. Verify it is the public WhatsApp number you want visitors to use before publishing. The number must be in international digits only (India: `91` + 10-digit mobile number).

- `googleFormUrl`: optional public Google Form URL, for example `https://docs.google.com/forms/d/e/FORM_ID/viewform`.
- `googleFormEmbedUrl`: optional Google Forms embed URL, usually the same URL with `/viewform?embedded=true`. Only use a form you own or are authorized to publish.

The on-page enquiry form prepares a message in the visitor's WhatsApp app; the visitor reviews and sends it. The site does not store submissions. A Google Form can be used as an additional submission path after its owner creates it and configures the URLs above. No placeholder Google Form link is configured; add the real form URL when it is ready. Add questions for intent (buy/sell), name, phone/WhatsApp, property type, locality, budget/expected price, details, and consent. Avoid collecting identity documents or sensitive financial data.

## Publish with GitHub Pages

Use a separate public repository for Melukote. The existing `enbsol/enbsol-site` repository already contains the Enbloc Solutions website and its `enblocsolutions.com` domain; do not replace those files for this project.

1. In GitHub, create a new public repository such as `melukote-net` under the `enbsol` account.
2. Copy the contents of this site folder into the **root** of the new repository. Include the hidden `.github/workflows/pages.yml` file.
3. In repository **Settings → Pages**, select **GitHub Actions** as the build and deployment source. Push the files to the `main` branch.
4. The root workflow publishes the repository on every push to `main`. Check **Actions** and wait for the Pages deployment to succeed.
5. Before adding DNS records, verify `melukote.net` in your GitHub account's Pages settings. Then, in the new repository's **Settings → Pages → Custom domain**, enter `melukote.net` and save. With a GitHub Actions publishing workflow, the custom domain is configured in repository settings; a `CNAME` file is not required. Enable **Enforce HTTPS** after DNS verification.

### GoDaddy DNS

After verifying the domain and adding it in GitHub Pages settings, configure the apex (`@`) in GoDaddy DNS with these [GitHub Pages A records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain) (remove conflicting apex A records):

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Optionally add these GitHub Pages IPv6 AAAA records:

| Type | Name | Value |
| --- | --- | --- |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |

For `www.melukote.net`, add a CNAME record with name `www` and value `enbsol.github.io`. Do not point a CNAME at the apex. DNS changes may take time to propagate. Confirm the custom domain and HTTPS status in GitHub Pages before sharing the site.

## Content and image attribution

History and visitor information are paraphrased from the linked [Mandya District Administration Melukote page](https://mandya.nic.in/en/tourist-place/melukote/), [Karnataka Tourism Melukote page](https://karnatakatourism.org/en/destinations/melukote/), and the [IGNCA report on Melukote temple rituals](https://ignca.gov.in/procession-on-the-temple-terrace/). The dedicated [history page](./history.html) distinguishes official historical descriptions from sacred local traditions. The homepage hillscape photo is by Sangama24 and is licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); the history-page temple hero image is by Philanthropist 1 under the same licence. The temple and Yoga Narasimha photos in the place cards are by A.Murali under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/); the Kalyani tank photo is by Shveta under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). See the image links in the page's Sources section for each file's details.

## Local preview

Open `index.html` in a browser, or serve this folder with any static HTTP server. No dependencies or build step are required.
