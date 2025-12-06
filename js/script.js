/**
 * HopeConnect - Main Functionality
 * Handles: API Quotes, Form Submission, UX Animations, and Toast Notifications
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==================================================
    // 1. DYNAMIC TOAST SYSTEM (Enhanced UX)
    // Creates a notification popup without changing HTML/CSS
    // ==================================================
    const ui = {
        showToast(message, type = 'success') {
            // Create the toast element
            const toast = document.createElement('div');
            toast.textContent = message;
            
            // Apply styles via JS so you don't need to edit style.css
            Object.assign(toast.style, {
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                padding: '12px 24px',
                backgroundColor: type === 'error' ? '#ef4444' : '#10b981', // Red or Green
                color: 'white',
                borderRadius: '8px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                fontFamily: 'inherit',
                fontSize: '0.9rem',
                fontWeight: '600',
                opacity: '0',
                transform: 'translateY(20px)',
                transition: 'all 0.3s ease',
                zIndex: '9999'
            });

            document.body.appendChild(toast);

            // Animate In
            requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateY(0)';
            });

            // Remove after 3 seconds
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(20px)';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }
    };

    // ==================================================
    // 2. STICKY HEADER SHADOW
    // Adds a subtle shadow when user scrolls down
    // ==================================================
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
            header.style.background = "rgba(255, 255, 255, 0.95)";
        } else {
            header.style.boxShadow = "none";
            header.style.background = "rgba(255, 255, 255, 0.85)";
        }
    });

    // ==================================================
    // 3. QUOTE API (The Bonus Task)
    // Fetches data from dummyjson.com
    // ==================================================
    const quoteBox = document.getElementById('quote-box');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const newQuoteBtn = document.getElementById('new-quote-btn');

    async function getQuote() {
        // UX: Disable button and show loading text
        newQuoteBtn.disabled = true;
        const originalBtnText = newQuoteBtn.innerText;
        newQuoteBtn.innerText = "Loading...";
        quoteText.style.opacity = "0.5";

        try {
            // Fetching data
            const response = await fetch('https://dummyjson.com/quotes/random');
            if (!response.ok) throw new Error('Network error');
            const data = await response.json();

            // Artificial delay (500ms) so users see the change happen
            await new Promise(r => setTimeout(r, 500));

            // Update DOM
            quoteText.innerText = `"${data.quote}"`;
            quoteAuthor.innerText = `— ${data.author}`;
            quoteText.style.opacity = "1";

        } catch (error) {
            console.error('Error:', error);
            quoteText.innerText = "The best view comes after the hardest climb.";
            quoteAuthor.innerText = "— Unknown (Offline Mode)";
            ui.showToast("Could not fetch new quote. Using backup.", "error");
        } finally {
            // Restore button
            newQuoteBtn.disabled = false;
            newQuoteBtn.innerText = originalBtnText;
        }
    }

    // Attach listener
    if(newQuoteBtn) {
        newQuoteBtn.addEventListener('click', getQuote);
        // Load one immediately on page load
        getQuote(); 
    }

    // ==================================================
    // 4. FORM SUBMISSION (Simulation)
    // Prevents reload and simulates an email send
    // ==================================================
    const form = document.getElementById('contact-form');
    
    if(form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault(); // Stop page reload

            const submitBtn = form.querySelector('button[type="submit"]');
            const nameInput = document.getElementById('name');
            const originalText = submitBtn.innerText;

            // UX: Loading State
            submitBtn.disabled = true;
            submitBtn.innerText = "Sending...";
            submitBtn.style.opacity = "0.7";

            // Simulate Network Delay (1.5 seconds)
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Success Action
            ui.showToast(`Thank you, ${nameInput.value}! Message received.`);
            form.reset();

            // Reset Button
            submitBtn.innerText = "Message Sent!";
            submitBtn.style.backgroundColor = "#10b981"; // Green

            // Revert Button after 3 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
                submitBtn.style.backgroundColor = ""; // Revert to CSS default
                submitBtn.style.opacity = "1";
            }, 3000);
        });
    }
});