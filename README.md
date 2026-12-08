# SmartBuy India — Amazon.in affiliate storefront

A responsive, static affiliate storefront starter. It runs locally and can be hosted free on GitHub Pages.

## Files
- `index.html` — storefront structure
- `styles.css` — responsive styling
- `app.js` — demo catalogue, category filters, search, sorting and Amazon search links
- `privacy.html` — starter privacy policy (customise before publishing)
- `disclosure.html` — affiliate disclosure page

## 1. Preview locally
No build tools are required. Open `index.html` in a browser. For a local web server, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 2. Add your Amazon Associates tracking ID
1. Apply at https://affiliate-program.amazon.in/ and follow the current programme requirements.
2. After approval, find your Amazon.in tracking ID (often formatted like `yourstore-21`; use the exact ID Amazon gives you).
3. Open `app.js` and replace:

```js
const ASSOCIATE_TAG = "YOUR_ASSOCIATE_TAG";
```

with your actual tracking ID. Until then, product links work as ordinary Amazon.in search links without affiliate attribution.

The current catalogue is illustrative. These are product search links, not claims about specific products, current prices, discounts, ratings or availability. Add only products and claims you have checked. Do not copy Amazon product images, reviews or pricing into this site unless you have the rights and use an approved method under the programme's current rules.

## 3. Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a new **public** repository, for example `smartbuy-india`.
3. Upload all files from this folder to the repository root (not the zip file itself).
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. Your site URL will look like `https://YOUR-USERNAME.github.io/smartbuy-india/`.

GitHub may take a few minutes to publish. If the site does not appear, check the Pages deployment status in the repository's Actions tab.

## 4. Before launch checklist
- Replace the demo brand name if desired and add a real contact email.
- Apply for Amazon Associates and use your exact approved tracking ID.
- Review the current Amazon Associates Operating Agreement, policies, link requirements, trademark rules and required disclosures. Approval is not guaranteed.
- Keep a clear affiliate disclosure near recommendations and links.
- Customise the privacy policy for any analytics, cookies, forms or other services you add.
- Do not show fabricated prices, discounts, star ratings, reviews, product availability or “best” claims.
- Add original, useful buying guides and update them regularly.
- Check the site on mobile and test every link.

## Notes
This is a front-end starter, not an Amazon store checkout. Purchases happen on Amazon.in. The site does not scrape Amazon, fetch live prices, store customer data or process payments. For current product data, use only methods and APIs permitted by Amazon's current programme terms.
