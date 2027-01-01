# ShopSphere — React + Django + MySQL E-commerce Starter

A responsive e-commerce starter with customer registration/login, product browsing, cart, checkout/order creation, and a persistent light/dark theme.

## Stack
- Frontend: React, Vite, React Router, Axios
- Backend: Python, Django, Django REST Framework, Simple JWT, django-cors-headers
- Database: MySQL

## 1. MySQL setup
Create a database (use MySQL Workbench or the MySQL command line):

```sql
CREATE DATABASE shopsphere_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 2. Backend setup (Windows PowerShell)
Open a terminal in the `backend` folder:

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create `backend/.env` based on `.env.example` and set your MySQL username/password.

```powershell
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend: http://127.0.0.1:8000  
Admin: http://127.0.0.1:8000/admin  
API products: http://127.0.0.1:8000/api/products/

Add products from Django Admin. Log in at `/admin`, open Products, and add product records with image URLs (optional).

## 3. Frontend setup
Open another terminal in `frontend`:

```powershell
npm install
npm run dev
```

Frontend: http://localhost:5173

## Demo flow
1. Register a customer account.
2. Log in.
3. Browse products and add them to the cart.
4. Open Cart and place an order.
5. Theme choice is saved in browser local storage.

## API endpoints
- `POST /api/auth/register/` — create customer account
- `POST /api/auth/token/` — login, returns JWT tokens
- `POST /api/auth/token/refresh/` — refresh access token
- `GET /api/products/` — list products
- `GET /api/products/<id>/` — product details
- `POST /api/orders/` — create order (JWT required)
- `GET /api/orders/` — current user's orders (JWT required)

## Notes
- This is a learning/project starter, not a production-ready store.
- Before production, add payment gateway integration, stock reservation/locking, email verification, password reset, rate limiting, image uploads, deployment secrets, HTTPS, and stronger order validation.
- Never commit `.env` or real database credentials.
