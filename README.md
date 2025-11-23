# Eventry

A full-stack event discovery and registration platform built with
**Next.js 14**, **MongoDB**, **Mongoose**, and **TailwindCSS**. Eventry
allows users to browse events, search in real-time, view detailed event
pages, register interest, complete registration with a payment form, and
receive confirmation via email using **Resend**.

------------------------------------------------------------------------
### 🔗 Live Demo  
👉 https://next-eventry.netlify.app/
------------------------------------------------------------------------
## 🚀 Features

### **Frontend**

-   Built with **Next.js App Router**
-   Server Components + Client Components architecture
-   Reusable UI components (EventCard, EventList, Navbar, Forms, etc.)
-   Real-time search with debounce
-   Automatic image blur placeholders using **plaiceholder**
-   Modern UI with TailwindCSS

### **Backend**

-   MongoDB connection via Mongoose
-   Event and User schemas with CRUD operations
-   Server Actions for:
    -   User registration & login
    -   Marking interest
    -   Marking event as "Going"
    -   Sending email confirmations
-   Data utilities to clean MongoDB `_id` fields

### **Authentication**

-   Simple context-based client authentication using:
    -   `AuthContext`
    -   `useAuth()` hook

### **Email Notifications**

-   Uses **Resend API**
-   Sends confirmation email after successful registration
-   Uses a React-based email template

------------------------------------------------------------------------

## 🛠️ Installation & Setup

### **1. Clone the repository**

``` bash
git clone https://github.com/asifahemmed2/Next_Eventry_Website
cd Next_Eventry_Website
```

### **2. Install dependencies**

``` bash
npm install
```

### **3. Create `.env.local`**

    MONGO_URI=your_mongodb_connection_string
    RESEND_API_KEY=your_resend_api_key

### **4. Run the development server**

``` bash
npm run dev
```

Then open:\
👉 http://localhost:3000

------------------------------------------------------------------------

## 🧩 Core Logic Overview

### 🔹 Event Fetching

Handled through `getAllEvents()` and `getEventById()` in **queries.js**.

### 🔹 User Authentication

`useAuth` stores user info in context.\
Login is processed through server action `performLogin`.

### 🔹 Interaction Buttons

-   "Interested" toggles user interest
-   "Going" redirects to payment page

State is updated via server actions (`addInterestedEvent`,
`addGoingEvent`).

### 🔹 Email Sending

After payment submission:

    sendEmail(eventId, user)

Uses **Resend** with a React email template.

------------------------------------------------------------------------

## 🧪 Technologies Used

  Tech                     Purpose
  ------------------------ ----------------------------
  **Next.js 14**           App Router, server actions
  **MongoDB + Mongoose**   Database & ORM
  **TailwindCSS**          Styling
  **Resend API**           Email notifications
  **Plaiceholder**         Image blur placeholder
  **React Context**        Authentication

------------------------------------------------------------------------

## 📬 Contact

For any issues or suggestions, feel free to reach out or open a pull
request.

------------------------------------------------------------------------

## 📝 License

This project is licensed under the MIT License.

------------------------------------------------------------------------

Enjoy building with **Eventry**! 🎉
