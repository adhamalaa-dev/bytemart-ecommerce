// js/bottom-nav.js
document.addEventListener("DOMContentLoaded", () => {
    // Exclude auth pages if needed
    const path = window.location.pathname;
    if (path.includes('index.html') || path.includes('signup.html')) {
        return;
    }

    // 1. Create link for CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/css/bottom-nav.css";
    document.head.appendChild(link);

    // 2. Define the nav items matching Lucide React icons
    const navItems = [
        { label: "Home", href: "home.html", icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
        { label: "Cart", href: "cart.html", icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>` },
        { label: "Favorites", href: "favorites.html", icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>` },
        { label: "Profile", href: "profile.html", icon: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>` }
    ];

    // 3. Create the nav element
    const nav = document.createElement("nav");
    nav.className = "bottom-nav";
    nav.setAttribute("role", "navigation");
    nav.setAttribute("aria-label", "Bottom Navigation");

    navItems.forEach(item => {
        const isActive = path.includes(item.href) || (path === '/' && item.href === 'home.html');
        const a = document.createElement("a");
        a.href = item.href;
        a.className = `bottom-nav-item ${isActive ? "active" : ""}`;
        a.setAttribute("aria-label", item.label);

        // Add bounce click effect
        a.addEventListener("mousedown", () => {
            a.style.transform = "scale(0.97)";
        });
        a.addEventListener("mouseup", () => {
            a.style.transform = "scale(1)";
        });
        a.addEventListener("mouseleave", () => {
            a.style.transform = "scale(1)";
        });
        
        a.addEventListener("touchstart", () => {
            a.style.transform = "scale(0.97)";
        });
        a.addEventListener("touchend", () => {
            a.style.transform = "scale(1)";
        });

        a.innerHTML = `
            ${item.icon}
            <div class="bottom-nav-label-container">
                <span class="bottom-nav-label" title="${item.label}">${item.label}</span>
            </div>
            ${item.label === 'Cart' ? '<span id="bottomCartCount" style="display:none;position:absolute;top:2px;right:4px;background:var(--destructive);color:white;border-radius:50%;font-size:10px;font-weight:bold;padding:2px 5px;min-width:14px;text-align:center;">0</span>' : ''}
        `;
        nav.appendChild(a);
    });

    document.body.appendChild(nav);

    // Initial entry animation
    nav.style.opacity = "0";
    nav.style.transform = "translate(-50%, 20px) scale(0.9)";
    nav.style.transition = "opacity 0.4s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    
    setTimeout(() => {
        nav.style.opacity = "1";
        nav.style.transform = "translate(-50%, 0) scale(1)";
    }, 50);

    // Sync cart count
    function updateBottomCartBadge() {
        if (typeof getCartCount === "function") {
            const badge = document.getElementById("bottomCartCount");
            if (badge) {
                const count = getCartCount();
                if (count > 0) {
                    badge.textContent = count;
                    badge.style.display = "block";
                } else {
                    badge.style.display = "none";
                }
            }
        }
    }

    updateBottomCartBadge();

    // Re-check periodically or monkey-patch the original getCartCount setter 
    // Since addToCart calls updateCartCount, we can override updateCartCount to also call this
    if (typeof window.updateCartCount === "function") {
        const originalUpdate = window.updateCartCount;
        window.updateCartCount = function() {
            originalUpdate();
            updateBottomCartBadge();
        };
    }
});