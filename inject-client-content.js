(function() {
    const updateContent = () => {
        // 1. SEO Alt Texts for Hero Images
        const heroImgs = document.querySelectorAll('[data-framer-name="Hero Bg Image"] img');
        const altTexts = [
            "Expert Goods & Services - Professional Air Conditioning Repair and Installation banner",
            "Expert Goods & Services - AMC and CMC HVAC Maintenance banner"
        ];
        heroImgs.forEach((img, idx) => {
            if (img && img.getAttribute('alt') !== altTexts[idx]) {
                img.setAttribute('alt', altTexts[idx] || "Expert Goods & Services HVAC Banner");
            }
        });

        // 2. Services Section Header
        const servicesHeader = document.querySelector('[data-framer-name="Service Section"] .framer-1hh97mw h2');
        if (servicesHeader && servicesHeader.textContent !== 'OUR SERVICES') {
            servicesHeader.textContent = 'OUR SERVICES';
        }

        // 3. Service Cards
        const serviceCards = {
            'climate-fix': {
                title: 'HVAC PROJECTS',
                desc: 'We offer turnkey solutions for all your HVAC needs. Once started our services stay with you for a lifetime to ensure hassle free operation of your HVAC machines.'
            },
            'cooling-experts': {
                title: 'AMC&CMC SERVICES',
                desc: 'We offer both Annual and Comprehensive maintenance for your HVAC machines. Dial now for a free inspection.'
            },
            'ac-cleaning': {
                title: 'AIR CONDITIONER REPAIR',
                desc: 'Facing a problem with your AC? Have an Expert at your doorstep with just a call.'
            },
            'hvac-service': {
                title: 'AIR CONDITIONER SALES',
                desc: 'We offer fresh Air conditioner sales of reputed brands at affordable prices.'
            }
        };

        Object.entries(serviceCards).forEach(([key, val]) => {
            document.querySelectorAll(`a[href*="${key}"]`).forEach(card => {
                const heading = card.querySelector('h1, h2, h3, h4, h5, h6');
                if (heading && heading.textContent !== val.title) {
                    heading.textContent = val.title;
                    heading.style.setProperty('--framer-text-color', 'var(--token-5d763ec3-6f47-4edd-9b30-e55dac385ab4, rgb(22, 24, 26))');
                }
                const desc = card.querySelector('p');
                if (desc && desc.textContent !== val.desc) {
                    desc.textContent = val.desc;
                    desc.style.setProperty('--framer-text-color', 'var(--token-bbdbbca7-6955-40be-871c-220d31349794, rgb(85, 85, 87))');
                }
            });
        });

        // 4. Clients Ticker
        const tickerCards = document.querySelectorAll('[data-framer-name="Ticker Card"]');
        if (tickerCards.length >= 3) {
            const clientTexts = [
                "Ahalya Eye Foundation • Datavox India • Hari Sree Residency • Hotel All Season • Hotel SAAS Tower",
                "Hotel Sea Bee • Hotel Sudarshan • International Airport • Jayalakshmi Silks • Kalyan Vastralaya",
                "Kerala Kaumudhi • Kerala Police Academy • Matha Medical Center • New Rajasthan marbles • State Bank of India • SUT Hospital • TUV Rheinland NIFE Academy • VKCET • Woodland"
            ];
            for (let i = 0; i < 3; i++) {
                const card = tickerCards[i];
                if (card) {
                    const heading = card.querySelector('h2');
                    if (heading && heading.textContent !== clientTexts[i]) {
                        heading.textContent = clientTexts[i];
                        heading.style.whiteSpace = 'nowrap';
                    }
                }
            }
        }

        // 5. About Section
        const aboutSection = document.querySelector('[data-framer-name="About Section"]');
        if (aboutSection) {
            // Heading in container
            const heading = aboutSection.querySelector('.framer-42svd5 h4');
            if (heading && heading.textContent !== 'About Expert Goods & Services (EGS India)') {
                heading.textContent = 'About Expert Goods & Services (EGS India)';
            }
            // Paragraph in container
            const desc = aboutSection.querySelector('.framer-3x7jgk p');
            const targetAboutText = "Expert Goods and Services was initially established in 2015 as a home appliances sales and repair service provider to cater to Corporate, Government and domestic clients. Our expertise in the field has been unmatched during the years. We have implemented much needed change in Repair and Services in Kollam in an effective and professional manner by providing highly skilled technicians.";
            if (desc && desc.textContent !== targetAboutText) {
                desc.textContent = targetAboutText;
            }
            // Contact Button number
            const contactBtn = aboutSection.querySelector('[data-framer-name="Contact Button"] p');
            if (contactBtn && contactBtn.textContent !== '+91 9895688833') {
                contactBtn.textContent = '+91 9895688833';
            }
            const contactBtnAlt = aboutSection.querySelector('[data-framer-name="Contact Button"] .framer-1b4elxg p');
            if (contactBtnAlt && contactBtnAlt.textContent !== '+91 9895688833') {
                contactBtnAlt.textContent = '+91 9895688833';
            }
            const contactLink = aboutSection.querySelector('[data-framer-name="Contact Button"]');
            if (contactLink && contactLink.getAttribute('href') !== 'tel:9895688833') {
                contactLink.setAttribute('href', 'tel:9895688833');
            }
        }

        // 6. Testimonials (in Team Section)
        const teamSection = document.querySelector('[data-framer-name="Team Section"]');
        if (teamSection) {
            const subTitle = teamSection.querySelector('.framer-rJmSa p');
            if (subTitle && subTitle.textContent.trim() !== 'WHAT OUR CLIENTS SAY') {
                subTitle.textContent = 'WHAT OUR CLIENTS SAY';
            }
            const mainTitle = teamSection.querySelector('.framer-lffqf3 h2');
            if (mainTitle && mainTitle.textContent.trim() !== 'Testimonials') {
                mainTitle.textContent = 'Testimonials';
            }
            
            // Hide the "Join Our Team" button
            const joinBtn = teamSection.querySelector('[data-framer-name="Hero Button"], [data-framer-name="Hero Button V2"]');
            if (joinBtn && joinBtn.style.display !== 'none') {
                joinBtn.style.display = 'none';
            }
        }

        const teamCards = document.querySelectorAll('[data-framer-name="Team Card"]');
        if (teamCards.length >= 3) {
            const testimonialData = [
                {
                    name: "Mr. Rajan Paul Joseph",
                    title: "MD, Noah's Pets Arc, Trivandrum",
                    quote: "Expert's service quality is very good. I've tried many service providers over the years but Experts team has impressed me so much that I've already asked them to include the rest of my AC's in their AMC package. Highly recommended."
                },
                {
                    name: "Mr. Satheesh",
                    title: "Manager, Manyavar, Ernakulam",
                    quote: "Good service provided. Very frank with customers on all complaints. Overall a value for money AMC package."
                },
                {
                    name: "The Manager",
                    title: "SBI, Kollam",
                    quote: "Timely response to complaint bookings and very good work quality. Been under Expert's AMC for around a year and we are very satisfied with their work. I will surely recommend Expert to others."
                }
            ];

            for (let i = 0; i < 3; i++) {
                const card = teamCards[i];
                if (!card) continue;
                const data = testimonialData[i];
                
                // Update Name
                const nameEl = card.querySelector('h5');
                if (nameEl && nameEl.textContent !== data.name) {
                    nameEl.textContent = data.name;
                }
                
                // Update Title
                const titleEl = card.querySelector('p');
                if (titleEl && titleEl.textContent !== data.title) {
                    titleEl.textContent = data.title;
                }
                
                // Disable links
                const link = card.querySelector('a');
                if (link && link.getAttribute('href')) {
                    link.removeAttribute('href');
                    link.style.cursor = 'default';
                }

                // Inject/update Quote
                const textWrapper = card.querySelector('[data-framer-name="Text Wrapper"]');
                if (textWrapper) {
                    let quoteEl = textWrapper.querySelector('.custom-testimonial-quote');
                    if (!quoteEl) {
                        quoteEl = document.createElement('blockquote');
                        quoteEl.className = 'custom-testimonial-quote';
                        quoteEl.style.fontSize = '13px';
                        quoteEl.style.lineHeight = '1.4';
                        quoteEl.style.color = '#f1f5f9';
                        quoteEl.style.marginTop = '8px';
                        quoteEl.style.fontStyle = 'italic';
                        quoteEl.style.fontWeight = '400';
                        quoteEl.style.borderLeft = '2px solid #1681ff';
                        quoteEl.style.paddingLeft = '8px';
                        quoteEl.style.textAlign = 'left';
                        textWrapper.appendChild(quoteEl);
                    }
                    if (quoteEl.textContent !== `"${data.quote}"`) {
                        quoteEl.textContent = `"${data.quote}"`;
                    }
                }
        // 7. Copyright Text
        const copyrights = document.querySelectorAll('.framer-1nqhy9j');
        copyrights.forEach(el => {
            const p = el.querySelector('p');
            const targetCopyrightText = "Copyright © 2015-2026 Expert Goods & Services (EGS India). All rights Reserved | Design By Cyberia Softwares Pvt.Ltd";
            if (p && p.innerHTML !== targetCopyrightText) {
                p.innerHTML = targetCopyrightText;
            }
        });

        // 8. Assign IDs to sections for smooth scrolling
        const servicesSection = document.querySelector('[data-framer-name="Service Section"]');
        if (servicesSection && servicesSection.id !== 'services') {
            servicesSection.id = 'services';
        }
        const teamSection = document.querySelector('[data-framer-name="Team Section"]');
        if (teamSection && teamSection.id !== 'testimonials') {
            teamSection.id = 'testimonials';
        }

        // 9. Rebuild entire Navigation menu to match the client's sitemap
        const sitemap = [
            { text: 'Home', href: '/' },
            { text: 'Company', href: '/company.html' },
            { text: 'Projects', href: '/#custom-projects' },
            { text: 'Products', href: '/products.html' },
            { text: 'Services', href: '/#services' },
            { text: 'Offers', href: '/offers.html' },
            { text: 'Support', href: '/support.html' },
            { text: 'Careers', href: '/careers.html' },
            { text: 'Contact', href: '/#custom-contact' }
        ];

        // A. Header Navigation (Desktop & Mobile viewports)
        const linksWrappers = document.querySelectorAll('[data-framer-name="Links Wrapper"]');
        linksWrappers.forEach(wrapper => {
            // Find one of the original link containers to clone
            const originalContainer = wrapper.querySelector('.framer-1om3yji-container') || wrapper.firstElementChild;
            if (!originalContainer) return;
            
            wrapper.innerHTML = '';
            
            sitemap.forEach(item => {
                const clone = originalContainer.cloneNode(true);
                const a = clone.querySelector('a') || clone;
                a.href = item.href;
                a.removeAttribute('target');
                
                // Update text
                const textElements = clone.querySelectorAll('p, span, h1, h2, h3, h4, h5, h6');
                let foundText = false;
                textElements.forEach(el => {
                    el.textContent = item.text;
                    foundText = true;
                });
                if (!foundText) {
                    a.textContent = item.text;
                }
                
                // Set active class if current page
                const isCurrent = window.location.pathname === item.href || 
                                  (item.href === '/' && (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')));
                if (isCurrent) {
                    a.classList.add('active');
                } else {
                    a.classList.remove('active');
                }
                
                wrapper.appendChild(clone);
            });
        });

        // B. Footer Navigation column
        const footers = document.querySelectorAll('footer');
        footers.forEach(footer => {
            // Find the links container in the footer Pages column
            const footerPagesCol = footer.querySelector('[data-framer-name="Pages"], [class*="Pages"], div:has(> a[href*="about.html"]), div:has(> a[href*="company.html"])');
            if (footerPagesCol && footerPagesCol.dataset.rebuilt !== 'true') {
                const originalLink = footerPagesCol.querySelector('a') || footerPagesCol.firstElementChild;
                if (originalLink) {
                    footerPagesCol.innerHTML = '';
                    
                    sitemap.forEach(item => {
                        const clone = originalLink.cloneNode(true);
                        const a = clone.querySelector('a') || clone;
                        a.href = item.href;
                        a.removeAttribute('target');
                        
                        const textElements = clone.querySelectorAll('p, span, h1, h2, h3, h4, h5, h6');
                        let foundText = false;
                        textElements.forEach(el => {
                            el.textContent = item.text === 'Contact' ? 'Contact Us' : item.text;
                            foundText = true;
                        });
                        if (!foundText) {
                            a.textContent = item.text === 'Contact' ? 'Contact Us' : item.text;
                        }
                        
                        footerPagesCol.appendChild(clone);
                    });
                    
                    footerPagesCol.dataset.rebuilt = 'true';
                }
            }
        });

        // 10. Scan and replace template phone number placeholders
        const phoneRegex = /\+?\s*\(\s*880\s*\)\s*\d+[\s-]*\d+[\s-]*\d+/g;
        const replacePhonesInTree = (root) => {
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
            let textNode;
            while (textNode = walker.nextNode()) {
                if (textNode.nodeValue.match(phoneRegex)) {
                    textNode.nodeValue = textNode.nodeValue.replace(phoneRegex, '+91 85890 35555');
                }
            }
        };
        replacePhonesInTree(document.body);

        // Update phone links
        document.querySelectorAll('a[href*="880"]').forEach(link => {
            link.href = 'tel:8589035555';
        });

        // 11. Point social icon links to # to prevent placeholder external redirection
        const socialLinks = document.querySelectorAll('a[href*="facebook.com"], a[href*="x.com"], a[href*="instagram.com"], a[href*="linkedin.com"]');
        socialLinks.forEach(link => {
            if (link.getAttribute('href') !== '#') {
                link.setAttribute('href', '#');
                link.removeAttribute('target');
            }
        });

        // 12. Fix empty image alt attributes for SEO
        document.querySelectorAll('img').forEach(img => {
            const alt = img.getAttribute('alt');
            const src = img.getAttribute('src') || '';
            if (!alt || alt.trim() === '') {
                if (src.includes('logo')) {
                    img.setAttribute('alt', 'Expert Goods & Services (EGS India) Logo');
                } else if (src.includes('ban')) {
                    img.setAttribute('alt', 'Expert Goods & Services HVAC Maintenance Banner');
                } else if (src.includes('pipe') || src.includes('hvac')) {
                    img.setAttribute('alt', 'HVAC Piping and Engineering Projects');
                } else if (src.includes('amc')) {
                    img.setAttribute('alt', 'Annual HVAC Maintenance Contracts (AMC/CMC)');
                } else if (src.includes('acrp') || src.includes('repair')) {
                    img.setAttribute('alt', 'Professional Air Conditioner Repair Services');
                } else if (src.includes('acs') || src.includes('sales')) {
                    img.setAttribute('alt', 'Energy Efficient Air Conditioner Sales');
                } else if (img.closest('[data-framer-name="Team Section"]')) {
                    img.setAttribute('alt', 'Satisfied EGS India Customer Testimonial');
                } else {
                    img.setAttribute('alt', 'Expert Goods & Services HVAC and Appliance Solutions');
                }
            }
        });
    };

    // Run immediately
    updateContent();

    // Run on events
    document.addEventListener('DOMContentLoaded', updateContent);
    window.addEventListener('load', updateContent);

    // Continuous check via MutationObserver
    const observer = new MutationObserver(updateContent);
    observer.observe(document.body || document.documentElement, { childList: true, subtree: true });
})();
