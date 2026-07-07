/**
 * inject-nav-override.js
 * 
 * Completely replaces the Framer template navigation (both desktop Links Wrapper
 * and the mobile drawer) with the correct 9-item EGS India sitemap.
 * 
 * This works by intercepting the rendered DOM — the Framer React bundle is
 * compiled and cannot be edited, so we override post-hydration via MutationObserver.
 */
(function () {

    const SITEMAP = [
        { text: 'Home',     href: '/' },
        { text: 'Company',  href: '/company.html' },
        { text: 'Projects', href: '/#custom-projects' },
        { text: 'Products', href: '/products.html' },
        { text: 'Services', href: '/#services' },
        { text: 'Offers',   href: '/offers.html' },
        { text: 'Support',  href: '/support.html' },
        { text: 'Careers',  href: '/careers.html' },
        { text: 'Contact',  href: '/#custom-contact' }
    ];

    // Labels in the Framer bundle that should be removed / replaced
    const TEMPLATE_LABELS = new Set([
        'About', 'About Us', 'Service Details', 'Blog Details', 'Blogs',
        'Project Details', 'Team', 'Team Details', '404'
    ]);

    // ─── DESKTOP NAV ──────────────────────────────────────────────────────────
    // The desktop nav lives in [data-framer-name="Links Wrapper"]
    // Each child is a .framer-1om3yji-container div wrapping an <a>

    let desktopDone = false;

    function rebuildDesktopNav() {
        if (desktopDone) return;

        const wrappers = document.querySelectorAll('[data-framer-name="Links Wrapper"]');
        if (!wrappers.length) return;

        wrappers.forEach(wrapper => {
            // Find one valid link container to use as a style template
            const template = wrapper.querySelector('.framer-1om3yji-container');
            if (!template) return;

            const existing = [...wrapper.querySelectorAll('a')];
            if (existing.length < 3) return; // React hasn't fully hydrated yet

            wrapper.innerHTML = '';

            SITEMAP.forEach(item => {
                const clone = template.cloneNode(true);
                const a = clone.querySelector('a');
                if (!a) return;

                a.href = item.href;
                a.removeAttribute('target');
                a.removeAttribute('rel');

                // Clear any active/highlight state
                a.dataset.highlight = 'false';

                // Replace ALL text nodes inside the anchor
                const textEls = clone.querySelectorAll('p, span');
                let set = false;
                textEls.forEach(el => {
                    if (!set) {
                        el.textContent = item.text;
                        set = true;
                    } else {
                        el.textContent = '';
                    }
                });
                if (!set) a.textContent = item.text;

                wrapper.appendChild(clone);
            });
        });

        desktopDone = true;
    }

    // ─── MOBILE DRAWER NAV ────────────────────────────────────────────────────
    // Framer renders the mobile menu as a full-screen overlay / drawer.
    // It renders a list of nav links with data-framer-name="Navigation Links"
    // inside a container that appears when the hamburger is clicked.
    //
    // Strategy: whenever ANY element with data-framer-name="Navigation Links"
    // and a TEMPLATE label appears, replace it immediately.

    const replacedNodes = new WeakSet();

    function fixMobileNavItems() {
        // Find all rendered nav link elements inside the mobile drawer
        const navLinks = document.querySelectorAll('[data-framer-name="Navigation Links"]');
        
        navLinks.forEach(link => {
            if (replacedNodes.has(link)) return;

            // Get the text label
            const labelEl = link.querySelector('p, span');
            const label = labelEl ? labelEl.textContent.trim() : link.textContent.trim();

            if (TEMPLATE_LABELS.has(label)) {
                // Hide this template nav item entirely
                link.style.display = 'none';
                link.setAttribute('aria-hidden', 'true');
                replacedNodes.add(link);
            }
        });

        // Also handle the container that holds all the mobile links
        // Find the "Links Wrapper" variant used in mobile
        const mobileMenuContainers = document.querySelectorAll('[data-framer-name="Nav Wrapper"]');
        mobileMenuContainers.forEach(navWrapper => {
            if (navWrapper.dataset.egsNavDone === 'true') return;

            const linksContainer = navWrapper.querySelector('[data-framer-name="Links Wrapper"]');
            if (!linksContainer) return;

            // Check if this is the mobile expanded variant (it has more than 5 children
            // or is inside a full-screen overlay)
            const linkItems = linksContainer.querySelectorAll('[data-framer-name="Navigation Links"]');
            if (linkItems.length < 5) return; // Only target the mobile full-list variant

            // Count template vs real links
            const templateCount = [...linkItems].filter(a => {
                const lbl = a.querySelector('p, span')?.textContent.trim() || a.textContent.trim();
                return TEMPLATE_LABELS.has(lbl);
            }).length;

            if (templateCount === 0) return; // already clean

            // Hide template items and inject our sitemap items
            linkItems.forEach(a => {
                const lbl = a.querySelector('p, span')?.textContent.trim() || a.textContent.trim();
                if (TEMPLATE_LABELS.has(lbl)) {
                    a.style.display = 'none';
                    a.setAttribute('aria-hidden', 'true');
                    replacedNodes.add(a);
                }
            });

            // Check if we need to inject the extra sitemap items (Products, Offers, Support, Careers)
            const extraItems = ['Products', 'Offers', 'Support', 'Careers'];
            extraItems.forEach(label => {
                const alreadyExists = [...linkItems].some(a => {
                    const lbl = a.querySelector('p, span')?.textContent.trim() || a.textContent.trim();
                    return lbl === label;
                });

                if (!alreadyExists) {
                    // Clone the "Services" nav item as a style template
                    const templateItem = [...linkItems].find(a => {
                        const lbl = a.querySelector('p, span')?.textContent.trim() || a.textContent.trim();
                        return lbl === 'Services';
                    });
                    if (!templateItem) return;

                    const clone = templateItem.cloneNode(true);
                    clone.style.display = '';
                    clone.removeAttribute('aria-hidden');

                    const sitemapEntry = SITEMAP.find(s => s.text === label);
                    if (sitemapEntry) {
                        clone.href = sitemapEntry.href;
                        const textEls = clone.querySelectorAll('p, span');
                        textEls.forEach(el => { el.textContent = label; });
                    }

                    linksContainer.appendChild(clone);
                }
            });

            navWrapper.dataset.egsNavDone = 'true';
        });
    }

    // ─── ALSO INTERCEPT THE FULL-SCREEN MOBILE OVERLAY ────────────────────────
    // Framer renders the mobile menu as a separate overlay component that has
    // ALL nav items as siblings. We intercept this too.

    function fixMobileOverlay() {
        // The mobile overlay is typically rendered in a fixed/absolute positioned container
        // Look for elements that have many Navigation Links children (the full page list)
        document.querySelectorAll('[data-framer-name="Links Wrapper"]').forEach(wrapper => {
            if (wrapper.dataset.egsOverlayDone === 'true') return;

            const allNavLinks = wrapper.querySelectorAll('[data-framer-name="Navigation Links"]');
            if (allNavLinks.length < 7) return; // The mobile full list has 10 items

            // This is the mobile expanded nav - replace it
            let templateItem = null;
            allNavLinks.forEach(navLink => {
                const lbl = navLink.querySelector('p, span')?.textContent.trim() || navLink.textContent.trim();
                if (TEMPLATE_LABELS.has(lbl)) {
                    navLink.style.display = 'none';
                    navLink.setAttribute('aria-hidden', 'true');
                } else if (!templateItem) {
                    templateItem = navLink; // First valid item is our clone template
                }
            });

            // Add missing items
            if (templateItem) {
                ['Products', 'Offers', 'Support', 'Careers'].forEach(label => {
                    const alreadyExists = [...allNavLinks].some(a => {
                        const lbl = a.querySelector('p, span')?.textContent.trim() || a.textContent.trim();
                        return lbl === label;
                    });
                    if (!alreadyExists) {
                        const clone = templateItem.cloneNode(true);
                        clone.style.display = '';
                        clone.removeAttribute('aria-hidden');
                        const sitemapEntry = SITEMAP.find(s => s.text === label);
                        if (sitemapEntry) {
                            clone.href = sitemapEntry.href;
                            clone.querySelectorAll('p, span').forEach(el => { el.textContent = label; });
                        }
                        templateItem.parentNode.appendChild(clone);
                    }
                });
            }

            wrapper.dataset.egsOverlayDone = 'true';
        });
    }

    // ─── RUN ──────────────────────────────────────────────────────────────────

    function runAll() {
        rebuildDesktopNav();
        fixMobileNavItems();
        fixMobileOverlay();
    }

    // Run immediately and on DOM changes (Framer hydrates asynchronously)
    runAll();
    document.addEventListener('DOMContentLoaded', runAll);
    window.addEventListener('load', runAll);

    // MutationObserver to catch React hydration and mobile menu open/close
    const navObserver = new MutationObserver(() => {
        desktopDone = false; // Allow re-check on every mutation
        runAll();
    });

    const startObserver = () => {
        navObserver.observe(document.body || document.documentElement, {
            childList: true,
            subtree: true
        });
    };

    if (document.body) {
        startObserver();
    } else {
        document.addEventListener('DOMContentLoaded', startObserver);
    }

})();
