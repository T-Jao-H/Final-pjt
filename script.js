document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Smooth "Read More" Expansion Accordion ---
    const readMoreButtons = document.querySelectorAll(".read-more-btn");

    readMoreButtons.forEach(button => {
        button.addEventListener("click", () => {
            const parentBox = button.parentElement;
            const hiddenSpan = parentBox.querySelector(".more-text");

            // Toggles the dynamic CSS expansion rules
            hiddenSpan.classList.toggle("show");

            if (hiddenSpan.classList.contains("show")) {
                button.textContent = "Read Less";
            } else {
                button.textContent = "Read More";
            }
        });
    });

    // --- 2. Premium Inter-Page Transition Routing ---
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            const targetUrl = link.getAttribute("href");

            // Skip animation overrides if clicking on anchor links or the active page link
            if (link.classList.contains("active") || targetUrl.startsWith("#")) {
                return;
            }

            // Stop the browser from changing pages instantly
            event.preventDefault();

            // Run the fade-out class animation defined in style.css
            document.body.classList.add("fade-out");

            // Safely redirect to the target page right as the visual fade completes
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 350); // Matches the 0.35s animation sequence window
        });
    });

    // --- 3. Dark Mode Toggle with Flash Prevention & Spam Protection ---
    const toggleBtn = document.getElementById("dark-mode-toggle");
    let isClickThrottled = false; 

    // Simply check if the inline script already added dark mode, and match the icon/stars
    if (document.body.classList.contains("dark-mode")) {
        if (toggleBtn) toggleBtn.textContent = "☀️";
        startStarEngine(); // Instantly fire up the stars if loading directly into dark mode
    }

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            if (isClickThrottled) return;

            isClickThrottled = true;
            setTimeout(() => { isClickThrottled = false; }, 500); 

            document.body.classList.toggle("dark-mode");
            
            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                toggleBtn.textContent = "☀️";
                startStarEngine(); // Turn the floating stars ON
            } else {
                localStorage.setItem("theme", "light");
                toggleBtn.textContent = "🌙";
                stopStarEngine(); // Turn the floating stars OFF
            }
        });
    }
});

// --- 4. Ambient Floating Star Engine ---
let starInterval = null;

function createStar() {
    // Safety check: Don't spawn if the user isn't in dark mode anymore
    if (!document.body.classList.contains('dark-mode')) return;

    // Locate our dedicated screen container
    const container = document.getElementById('star-container');
    if (!container) return;

    const star = document.createElement('div');
    star.classList.add('floating-star');
    
    // Mix up the star icons for visual variety
    const starTypes = ['✦', '✧', '•', '★'];
    star.innerText = starTypes[Math.floor(Math.random() * starTypes.length)];

    // Decide whether to place it on the left side or right side gutter
    const isLeftEdge = Math.random() > 0.5;
    
    // Uses viewport percentage (vw) instead of pixels (px)
    const borderPadding = Math.random() * 22; // Spawns from 0% to 22% of screen width inward
    
    if (isLeftEdge) {
        star.style.left = `${borderPadding}vw`;
    } else {
        star.style.right = `${borderPadding}vw`;
    }

    // --- UPDATED: Spawn randomly ONLY within the currently visible scrolled area ---
    const scrollOffset = window.scrollY; // How far down the user has scrolled
    const visibleHeight = window.innerHeight; // The height of their actual monitor/screen
    
    // Places the star perfectly in the visible window, no matter how far down they scroll
    star.style.top = `${scrollOffset + (Math.random() * visibleHeight)}px`;

    // Increased sizes and broader float paths
    const size = Math.random() * 10 + 8;        // Size ranges from 8px to 18px
    const duration = Math.random() * 2.5 + 2;   // Lifetime ranges from 2s to 4.5s
    const driftX = (Math.random() - 0.5) * 40;  // Wider drift left or right
    const spin = (Math.random() - 0.5) * 90;    // Random twist angle

    star.style.setProperty('--star-size', `${size}px`);
    star.style.setProperty('--duration', `${duration}s`);
    star.style.setProperty('--move-x', `${driftX}px`);
    star.style.setProperty('--rotation', `${spin}deg`);

    container.appendChild(star);

    // Clean up the DOM element immediately after it disappears
    setTimeout(() => {
        star.remove();
    }, duration * 1000);
}

// RESTORED: The engine starters that were missing!
function startStarEngine() {
    if (!starInterval) {
        // Create the dedicated screen tracking container if it doesn't exist yet
        if (!document.getElementById('star-container')) {
            const container = document.createElement('div');
            container.id = 'star-container';
            document.body.appendChild(container);
        }
        starInterval = setInterval(createStar, 250); // Slightly faster spawn rate (250ms) to fill out long pages
    }
}

function stopStarEngine() {
    if (starInterval) {
        clearInterval(starInterval);
        starInterval = null;
    }
    // Instantly wipe away the container and all stars to leave the DOM clean
    const container = document.getElementById('star-container');
    if (container) {
        container.remove();
    }
}