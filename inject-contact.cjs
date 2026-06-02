const fs = require('fs');

let htmlContent = fs.readFileSync('index.html', 'utf8');

// The block we injected starts with '    <!-- Custom Contact Section Styles -->'
// and ends right before '</head>'
const startIndex = htmlContent.indexOf('    <!-- Custom Contact Section Styles -->');
const endIndex = htmlContent.indexOf('</head>', startIndex);

if (startIndex !== -1 && endIndex !== -1) {
    htmlContent = htmlContent.slice(0, startIndex) + htmlContent.slice(endIndex);
}

const headEnd = htmlContent.indexOf('</head>');

const customContactBlock = `
    <!-- Custom Contact Section Styles -->
    <style>
      /* Hide the original Framer Contact Sections entirely to prevent layout clash */
      .framer-C50ZI {
          display: none !important;
      }

      /* Custom Contact Section Styling */
      .custom-contact-section {
          padding: 80px 5%;
          background: linear-gradient(126deg, rgb(0, 190, 232) 0%, rgb(37, 104, 239) 100%);
          font-family: "Instrument Sans", "DM Sans", sans-serif;
          color: #fff;
          margin-top: 50px;
      }
      .custom-contact-container {
          max-width: 1200px;
          margin: 0 auto;
      }
      .custom-contact-header {
          text-align: center;
          margin-bottom: 50px;
      }
      .custom-contact-header h5 {
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 10px;
          font-weight: 600;
      }
      .custom-contact-header h2 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
      }
      .custom-contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
      }
      @media (min-width: 1024px) {
          .custom-contact-grid {
              grid-template-columns: 1.5fr 1fr;
          }
      }
      
      .locations-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
      }
      .custom-location-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 24px;
          transition: transform 0.3s ease;
      }
      .custom-location-card:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.15);
      }
      .custom-location-card h3 {
          font-size: 1.3rem;
          margin-bottom: 15px;
          color: #fff;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          padding-bottom: 10px;
      }
      .custom-detail {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 10px;
          font-size: 0.95rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.9);
      }
      .custom-detail strong {
          min-width: 70px;
          color: #fff;
      }
      .custom-detail a {
          color: #fff;
          text-decoration: underline;
          text-decoration-color: rgba(255,255,255,0.4);
      }

      .custom-form-wrapper {
          background: #fff;
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          color: #16181a;
          height: fit-content;
      }
      .custom-form-wrapper h3 {
          font-size: 1.8rem;
          margin-bottom: 25px;
          color: #142c43;
      }
      .custom-form-group {
          margin-bottom: 20px;
      }
      .custom-form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #555557;
      }
      .custom-form-group input, 
      .custom-form-group textarea {
          width: 100%;
          padding: 14px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-family: inherit;
          font-size: 1rem;
          background: #f9f9f9;
          transition: border-color 0.3s ease;
          box-sizing: border-box;
      }
      .custom-form-group input:focus, 
      .custom-form-group textarea:focus {
          outline: none;
          border-color: #1681ff;
          background: #fff;
      }
      .custom-submit-btn {
          background: #1681ff;
          color: #fff;
          border: none;
          padding: 16px 32px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          width: 100%;
          transition: background 0.3s ease;
      }
      .custom-submit-btn:hover {
          background: #142c43;
      }
    </style>

    <template id="custom-contact-template">
      <section class="custom-contact-section" id="custom-contact">
        <div class="custom-contact-container">
          <div class="custom-contact-header">
            <h5>Get In Touch</h5>
            <h2>CONTACT US NOW</h2>
          </div>
          
          <div class="custom-contact-grid">
            
            <div class="locations-container">
              
              <!-- Kollam -->
              <div class="custom-location-card">
                <h3>Kollam (Head Office)</h3>
                <div class="custom-detail">
                  <strong>Address:</strong>
                  <span>KMC/46/322, First Floor, VT Tower, Nr District Hospital, Hospital Road, Kollam-691001, Kollam</span>
                </div>
                <div class="custom-detail">
                  <strong>Phone:</strong>
                  <span>9895688833, 04742950513</span>
                </div>
                <div class="custom-detail">
                  <strong>Email:</strong>
                  <span><a href="mailto:info@egsindia.in">info@egsindia.in</a></span>
                </div>
              </div>

              <!-- Thiruvananthapuram -->
              <div class="custom-location-card">
                <h3>Thiruvananthapuram</h3>
                <div class="custom-detail">
                  <strong>Address:</strong>
                  <span>Mahesh Estates, TC 29/4590 CV Raman Pillai Road, Vazhuthacaud Trivandrum, Kerala, 695014, Thiruvananthapuram</span>
                </div>
                <div class="custom-detail">
                  <strong>Phone:</strong>
                  <span>04714248080, 8589035555</span>
                </div>
                <div class="custom-detail">
                  <strong>Email:</strong>
                  <span><a href="mailto:info@egsindia.in">info@egsindia.in</a></span>
                </div>
              </div>

              <!-- Ernakulam -->
              <div class="custom-location-card">
                <h3>Ernakulam</h3>
                <div class="custom-detail">
                  <strong>Address:</strong>
                  <span>Second Floor, Pukalakkatt Building Changampuzha Park, Metro Piller No. 465, Near Changampuzha Metro Station Edapally, Elamakkara PO, Cochin- 26, Kerala, 682026, Ernakulam</span>
                </div>
                <div class="custom-detail">
                  <strong>Phone:</strong>
                  <span>8589935555, 04844010280</span>
                </div>
                <div class="custom-detail">
                  <strong>Email:</strong>
                  <span><a href="mailto:info@egsindia.in">info@egsindia.in</a></span>
                </div>
              </div>

              <!-- Thrissur -->
              <div class="custom-location-card">
                <h3>Thrissur</h3>
                <div class="custom-detail">
                  <strong>Address:</strong>
                  <span>17/81/15 A Tower Calvery Junction Poothole Road Poothole, Thrissur Kerala 680004, Thrissur</span>
                </div>
                <div class="custom-detail">
                  <strong>Phone:</strong>
                  <span>9995997766, 8943571111</span>
                </div>
                <div class="custom-detail">
                  <strong>Email:</strong>
                  <span><a href="mailto:info@egsindia.in">info@egsindia.in</a></span>
                </div>
              </div>

              <!-- Chennai -->
              <div class="custom-location-card">
                <h3>Chennai</h3>
                <div class="custom-detail">
                  <strong>Address:</strong>
                  <span>Periyamet, Chennai, Tamil Nadu 600003, Chennai</span>
                </div>
                <div class="custom-detail">
                  <strong>Phone:</strong>
                  <span>9895887755, 9061555444</span>
                </div>
                <div class="custom-detail">
                  <strong>Email:</strong>
                  <span><a href="mailto:info@egsindia.in">info@egsindia.in</a></span>
                </div>
              </div>

            </div>

            <div class="form-container">
              <div class="custom-form-wrapper">
                <h3>Send an Enquiry</h3>
                <form action="#" method="POST">
                  <div class="custom-form-group">
                    <label for="contact-name">Name</label>
                    <input type="text" id="contact-name" name="name" required placeholder="John Doe">
                  </div>
                  <div class="custom-form-group">
                    <label for="contact-email">E-mail</label>
                    <input type="email" id="contact-email" name="email" required placeholder="john@example.com">
                  </div>
                  <div class="custom-form-group">
                    <label for="contact-subject">Subject</label>
                    <input type="text" id="contact-subject" name="subject" required placeholder="Project Enquiry">
                  </div>
                  <div class="custom-form-group">
                    <label for="contact-message">Message</label>
                    <textarea id="contact-message" name="message" rows="5" required placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" class="custom-submit-btn">Send Message</button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </template>

    <script>
      // Inject Custom Contact Section exactly where the old one was
      // We use a robust approach targeting the footer
      document.addEventListener("DOMContentLoaded", () => {
          const injectContactSection = () => {
              if (document.getElementById('custom-contact')) return; // Already injected
              
              const footers = document.querySelectorAll('footer');
              // Find the main footer wrapper
              let targetFooter = null;
              for(let i=0; i<footers.length; i++) {
                 if (footers[i].getAttribute('data-framer-name') === 'Footer Section' || footers[i].classList.contains('framer-1uuntwx') || footers[i].classList.contains('framer-4MMMe')) {
                     targetFooter = footers[i];
                     break;
                 }
              }
              if (!targetFooter && footers.length > 0) targetFooter = footers[0];
              
              if (targetFooter) {
                  // Because the footer is inside a framer-root wrapper, inserting before it is safe
                  // Alternatively we insert it into a container that survives React hydration
                  const template = document.getElementById('custom-contact-template');
                  const wrapper = document.createElement('div');
                  wrapper.innerHTML = template.innerHTML;
                  targetFooter.parentNode.insertBefore(wrapper.firstElementChild, targetFooter);
              } else {
                  // Fallback: just append to main or body
                  const template = document.getElementById('custom-contact-template');
                  const wrapper = document.createElement('div');
                  wrapper.innerHTML = template.innerHTML;
                  const main = document.getElementById('main') || document.body;
                  main.appendChild(wrapper.firstElementChild);
              }
          };

          // Try immediate injection
          injectContactSection();

          // Re-check safely with a MutationObserver to ensure React hasn't wiped our injected section
          const observer = new MutationObserver(() => {
              if (!document.getElementById('custom-contact')) {
                  injectContactSection();
              }
          });
          observer.observe(document.body, { childList: true, subtree: true });
      });
      
      // Also inject after window load just in case
      window.addEventListener('load', () => {
          if (!document.getElementById('custom-contact')) {
             const footers = document.querySelectorAll('footer');
             let targetFooter = null;
             for(let i=0; i<footers.length; i++) {
                 if (footers[i].getAttribute('data-framer-name') === 'Footer Section' || footers[i].classList.contains('framer-1uuntwx') || footers[i].classList.contains('framer-4MMMe')) {
                     targetFooter = footers[i];
                     break;
                 }
             }
             if (!targetFooter && footers.length > 0) targetFooter = footers[0];
             if(targetFooter) {
                 const template = document.getElementById('custom-contact-template');
                 const wrapper = document.createElement('div');
                 wrapper.innerHTML = template.innerHTML;
                 targetFooter.parentNode.insertBefore(wrapper.firstElementChild, targetFooter);
             }
          }
      });
    </script>
`;

const modifiedHtml = htmlContent.slice(0, headEnd) + customContactBlock + htmlContent.slice(headEnd);

fs.writeFileSync('index.html', modifiedHtml);
console.log('Successfully injected custom Contact section logic into index.html');
