# Task 20 - Laundry Services Web App

## Objective

The objective of this project is to design and develop a responsive laundry service web application that allows users to explore laundry services, add services to a cart, book appointments and receive email confirmations.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- EmailJS
- Font Awesome

## Features

### 1. Navigation Bar
- Responsive navigation bar.
- Logo and username.
- Home, Services, About Us and Contact Us links.
- Mobile navigation menu.

### 2. Hero Section
- Laundry service heading and description.
- Laundry-related image.
- Book a Service Today button that navigates to the services section.

### 3. Service Overview
Displays service achievements:
- 15+ Laundry Services
- 240+ Happy Customers
- 2+ Years of Experience

### 4. Booking Services
- Displays available laundry services with prices.
- Add Items and Remove Now buttons.
- Dynamically updates the cart.
- Calculates the total amount automatically.
- Displays a message when the cart is empty.

### 5. Booking Form
- Full name input.
- Email address input.
- Phone number input.
- Form validation.
- Booking confirmation message.

### 6. Email Confirmation
- Uses EmailJS to send booking details.
- Sends customer name, email, phone number, selected services and total amount.
- Displays a success message after successful email delivery.

### 7. Quality Description
Highlights four important service qualities:
- Premium Services
- Quick Support
- Timely Delivery
- Affordable Prices

### 8. Newsletter Subscription
- Full name and email inputs.
- Subscribe button.
- Subscription confirmation message.

### 9. Footer
- Brand logo and description.
- Quick navigation links.
- Important links.
- Contact details.
- Social media links.

## Project Structure

```text
Task20/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Download or clone the repository.
2. Open the Task20 folder in VS Code.
3. Configure EmailJS using your Public Key, Service ID and Template ID in `script.js`.
4. Open `index.html` in a browser.
5. Explore the available laundry services.
6. Add services to the cart and check the total amount.
7. Enter your details and click Book Now.
8. Check your configured email address for the booking confirmation.

## Author

Ashana Shaikh
