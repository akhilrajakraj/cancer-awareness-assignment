Here is a professional, high-impact `README.md` file. It highlights the **Bonus Task**, your **Design Choices**, and **Technical Skills**.

Copy the code block below and paste it into your `README.md` file.

````markdown
# 🎗️ HopeConnect - Cancer Awareness & Support

![Project Status](https://img.shields.io/badge/Status-Completed-success)
![Tech Stack](https://img.shields.io/badge/Stack-HTML_CSS_JS-blue)
![Responsive](https://img.shields.io/badge/Design-Responsive-orange)

## 📖 Project Overview

**HopeConnect** is a responsive web platform designed to raise awareness for cancer support and connect volunteers with the cause. This project was developed as part of the **Internship Technical Assignment** to demonstrate proficiency in frontend development, API integration, and UI/UX design.

The goal was to create a semantic, accessible, and visually engaging landing page that includes a contact mechanism and dynamic content fetching.

### 🚀 Live Demo
**[View Live Project Here]( https://akhilrajakraj.github.io/cancer-awareness-assignment/)**

---

## ✨ Key Features

* **Responsive Hero Section:** Features a parallax background effect with a gradient overlay for text readability.
* **🔮 Bonus Task - API Integration:** Fetches real-time inspirational quotes using the `DummyJSON` API with error handling and fallback support.
* **📱 Fully Responsive:** Optimized for Mobile, Tablet, and Desktop using CSS Media Queries.
* **✉️ Functional Contact Form:** Includes a simulated backend response with a custom **Toast Notification System** (no default browser alerts).
* **🎨 Modern UI:** Utilizes **Glassmorphism**, CSS Variables (Design Tokens), and smooth scrolling for a premium feel.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure (`<header>`, `<section>`, `<nav>`).
* **CSS3:** Flexbox, CSS Variables, Backdrop Filters, and Keyframe Animations.
* **JavaScript (ES6+):** `Async/Await` for API calls, DOM manipulation, and Event Listeners.

---

## 📂 Directory Structure

```text
cancer-awareness-assignment/
│
├── index.html           # Main entry point
├── README.md            # Project documentation
├── css/
│   └── style.css        # Global styles & responsive queries
├── js/
│   └── script.js        # API logic & Form handling
└── assets/
    └── images/
        └── banner.png   # Hero background image
````

-----

## 💡 Code Highlights

### 1\. API Fetching (The Bonus Task)

I implemented an asynchronous fetch function to get random quotes. It includes a loading state and error handling to ensure a smooth user experience even if the API fails.

```javascript
async function getQuote() {
    try {
        const response = await fetch('[https://dummyjson.com/quotes/random](https://dummyjson.com/quotes/random)');
        const data = await response.json();
        // Updates UI...
    } catch (error) {
        // Falls back to offline quote...
    }
}
```

### 2\. Custom Toast Notifications

Instead of using `alert()`, I built a custom notification system in vanilla JavaScript to provide instant feedback upon form submission.

-----

## 🚀 How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/cancer-awareness-assignment.git](https://github.com/akhilrakaraj/cancer-awareness-assignment.git)
    ```
2.  **Navigate to the project folder:**
    ```bash
    cd cancer-awareness-assignment
    ```
3.  **Open `index.html`:**
    You can open the file directly in your browser or use a Live Server extension in VS Code.

-----

## 👤 Author

**Akhil Raj** *Web Developer & Design Student* *University of Kerala*

-----

*Submitted for the Internship Technical Assessment - Dec 2025*

```
