# 🛒 Shopping App

A **React online store** with full features: product browsing, filtering, search, product details, shopping cart, simple authentication, and light/dark theme.

---

## 🌐 Live Demo

Try the project live on **Netlify**: [View Live Demo](https://alireza-e-commerce.netlify.app/)

---

## 🌟 Features

* **Home Page** with attractive background and logo
* **Product List** with filters by category, price, and rating
* **Product Details** showing description, price, and add-to-cart button
* **Shopping Cart** with add, remove, and quantity adjustment
* **Auth Form** with Yup validation and simulated JWT stored in **LocalStorage**
* **Notifications** using **React Toastify** for error messages and login submission
* **Dark/Light Theme** saved in LocalStorage
* **Quick Search** and simple notifications

---

## 🛠 Technologies

* **React 19** + **React Router 7**
* **Context API** for managing Auth, Cart, Product, and Theme
* **Formik + Yup** for forms and validation
* **Axios** for API requests (FakeStoreAPI)
* **Tailwind CSS** for styling and Dark Mode
* **React Icons** for icons
* **React Toastify** for notifications
* **Vite** for fast development and build

---

## ⚙️ Installation & Running

1. Clone the repository:

```bash
git clone https://github.com/<username>/<repo-name>.git
cd <repo-name>
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open your browser at:

```
http://localhost:5173
```

---

## 📂 Project Structure

```
📦src
 ┣ 📂components
 ┃ ┣ Auth.jsx
 ┃ ┣ FilterBar.jsx
 ┃ ┗ Topbar.jsx
 ┣ 📂context
 ┃ ┣ AuthContext.jsx
 ┃ ┣ CartContext.jsx
 ┃ ┣ ProductContext.jsx
 ┃ ┗ ThemeContext.jsx
 ┣ 📂pages
 ┃ ┣ Footer.jsx
 ┃ ┣ Home.jsx
 ┃ ┣ ProductBasket.jsx
 ┃ ┣ ProductDetails.jsx
 ┃ ┗ ProductList.jsx
 ┣ 📂services
 ┃ ┗ ProductService.js
 ┣ Api.js
 ┣ App.jsx
 ┣ main.jsx
 ┗ index.css
```

---

## 🌐 API

* FakeStoreAPI: [https://fakestoreapi.com/products](https://fakestoreapi.com/products)
* Simulated JWT stored in LocalStorage (`jwtToken`)

---

## 📦 Dependencies

**Dependencies**

* react, react-dom, react-router-dom
* axios, formik, yup, react-icons, tailwindcss, react-toastify

**Dev Dependencies**

* vite, @vitejs/plugin-react, eslint, eslint-plugin-react-hooks, eslint-plugin-react-refresh

---

## 🤝 Contributing

1. Fork the project
2. Create a new branch: `git checkout -b feature/my-feature`
3. Commit your changes and open a Pull Request
