# FakeStore E-Commerce App

My React module project for Coding Temple. A front-end e-commerce app that
views, creates, updates, and deletes products through
[FakeStoreAPI](https://fakestoreapi.com/).

Built with **React**, **React Router**, **Axios**, and **React Bootstrap**,
scaffolded with Vite.

> **Important:** FakeStoreAPI is a mock API for testing. It answers POST, PUT,
> and DELETE requests with a success response, but nothing is actually saved.
> If you add a product and then reload the product list, it will not be there.
> That is expected — the app is built to show the front-end interaction.

## Setup

```bash
git clone https://github.com/caden7216/fakestore-app.git
cd fakestore-app
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Pages and Routes

| Route | Page | What it does |
| --- | --- | --- |
| `/` | Home | Welcome message and a button through to the products |
| `/products` | Product Listing | Fetches all products and shows them as cards |
| `/products/:id` | Product Details | One product, with Add to Cart, Edit, and Delete |
| `/add-product` | Add Product | Form that POSTs a new product |
| `/edit-product/:id` | Edit Product | Form pre-filled with the product, PUTs the changes |

## Project Structure

```
src/
├── components/
│   ├── NavBar.jsx        # React Bootstrap navbar, collapses on mobile
│   └── ProductCard.jsx   # reusable card used by the listing page
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── AddProduct.jsx
│   └── EditProduct.jsx
├── App.jsx               # all the routes
├── main.jsx              # BrowserRouter + Bootstrap CSS import
└── index.css
```

## How It Works

- **State** is handled with `useState`, and `useEffect` runs the fetch once when
  a page loads.
- **Axios** does all four request types: `get`, `post`, `put`, and `delete`.
- **React Router** handles navigation. The details and edit pages use
  `useParams()` to read the `:id` out of the URL, and the delete flow uses
  `useNavigate()` to send you back to the listing afterwards.
- **React Bootstrap** components (`Container`, `Row`, `Col`, `Card`, `Form`,
  `Modal`, `Navbar`, `Spinner`, `Alert`) handle the UI and the responsiveness.
- **Loading states** show a `Spinner` while a request is in flight.
- **Errors** show a red `Alert` instead of a blank page.
- **Deleting** opens a confirmation `Modal` first, and only sends the DELETE
  request if you confirm.

## Something I Ran Into

When you ask FakeStoreAPI for a product id that does not exist, it does **not**
send back a 404. It sends back a **200 with an empty body**, so the `catch`
block never runs and the page rendered an empty product with just a "$" on it.

I had to check the response myself:

```js
if (!response.data || !response.data.id) {
  setError('Sorry, we could not find a product with that id.')
} else {
  setProduct(response.data)
}
```

Both `/products/99999` and `/edit-product/99999` now show a proper error message
with a link back to the product list.
