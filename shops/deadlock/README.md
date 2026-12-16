# Herman Shop

Herman Shop is a Persian, right-to-left grocery shop built with React and TypeScript. It includes product categories, offers, search, product details, sorting, a persistent cart, checkout, a demo countdown, and light and dark themes.

[Open the live shop](https://deadlock-shop-u6g1.vercel.app/)

![Herman Shop on mobile](./docs/mobile.png)

[![CI](https://github.com/rojinh84-lgtm/deadlock-shop/actions/workflows/deploy.yml/badge.svg)](https://github.com/rojinh84-lgtm/deadlock-shop/actions/workflows/deploy.yml)

## Run locally

```sh
npm install
npm run dev
```

Search from the header, or open the cart and choose «ادامه تا تسویه‌حساب».
Checkout validates the buyer's name, mobile number and address. A successful
demo order is saved in this browser's local storage and the cart is cleared.
There is no payment or server-side order processing. The demo countdown is
shown on the home page and can be restarted after it ends.

The home page also shows banners and promotions when the API provides them.
Search offers keyboard navigation through product suggestions.

Run the project checks with `npm run ci`.

## Run with Docker

```sh
docker build -t deadlock-shop .
docker run --rm -p 8080:80 deadlock-shop
```

Then open <http://localhost:8080>.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for the changes included in version 1.0.0.

## Run the published image

After the image has been published to GitHub Container Registry, run:

```sh
docker run -d -p 8080:80 ghcr.io/rojinh84-lgtm/deadlock-shop:1.0.0
```

Then open <http://localhost:8080>.
