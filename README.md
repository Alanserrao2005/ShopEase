# 🛒 ShopEase - E-commerce Demo Website

ShopEase is a front-end **e-commerce store demo** built with HTML, CSS,
and JavaScript.\
It showcases a product catalog, shopping cart, checkout flow, and
interactive UI features.

------------------------------------------------------------------------

## 🚀 Features

-   **Product Catalog**
    -   Multiple categories (Apparel, Electronics, Home Goods, Beauty,
        Sports, Toys, Books, Food, etc.)
    -   Search bar & category filter
    -   Responsive grid layout
-   **Product Details**
    -   Modal view with image, description, price, and quantity selector
    -   Individual product detail page (`product.html`)
-   **Shopping Cart**
    -   Add, update, and remove items
    -   Cart modal on homepage + dedicated `cart.html` page
    -   Promo code input (basic demo logic)
    -   Cart summary with total cost
-   **Checkout Flow**
    -   Progress steps (Cart → Address → Payment → Confirm)
    -   Checkout form with name, email, and address
    -   Simulated order placement (no backend integration)
-   **UI/UX Enhancements**
    -   Sticky header with search & cart button
    -   Scroll-to-top button
    -   Animated background & hover effects
    -   Accessible modals (keyboard support, ARIA attributes)

------------------------------------------------------------------------

## 📂 Project Structure

    .
    ├── index.html        # Homepage with product grid
    ├── product.html      # Single product details page
    ├── cart.html         # Shopping cart page
    ├── checkout.html     # Checkout page
    ├── style.css         # Styling (responsive, animations, theme)
    ├── script.js         # App logic (cart, filtering, modals, etc.)
    └── images/           # Product & hero images (placeholders)

------------------------------------------------------------------------

## 🛠️ Technologies Used

-   **HTML5** -- Semantic structure\
-   **CSS3** -- Responsive design, animations, layout\
-   **JavaScript (ES6)** -- Dynamic rendering, cart logic, filtering,
    checkout flow

------------------------------------------------------------------------

## 📖 How to Use

1.  Clone or download this repository:

    ``` bash
    git clone https://github.com/your-username/shopease-demo.git
    ```

2.  Open `index.html` in your browser.

3.  Browse products, add them to cart, and proceed to checkout.

4.  (Optional) Replace placeholder images in the `images/` folder with
    your own.

------------------------------------------------------------------------

## ⚡ Future Improvements

-   Backend integration (Node.js, Django, or Firebase)
-   User authentication (login/register)
-   Payment gateway integration
-   Persistent cart using `localStorage` or a database
-   Admin dashboard for product management

------------------------------------------------------------------------

## 📜 License

This project is open-source and free to use for learning and
customization.
