(function() {
    // Inject the template and styles into the document head
    const styleAndTemplate = `
    <style>
      /* Projects Section Styles */
      .custom-projects-section {
          width: 100%;
          background: #f8fafc;
          padding: 80px 20px;
          font-family: 'Inter', sans-serif;
          color: #0f172a;
          position: relative;
          overflow: hidden;
      }
      
      .custom-projects-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
      }
      
      .custom-projects-header {
          text-align: center;
          margin-bottom: 60px;
      }
      
      .custom-projects-header h5 {
          color: #1681ff;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 14px;
          margin-bottom: 12px;
      }
      
      .custom-projects-header h2 {
          font-size: 42px;
          font-weight: 800;
          color: #0b1c3c;
          line-height: 1.2;
          margin: 0;
      }
      
      .custom-projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
      }
      
      .custom-project-card {
          background: #ffffff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
      }
      
      .custom-project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(22, 129, 255, 0.15);
      }
      
      .custom-project-image {
          width: 100%;
          height: 240px;
          object-fit: cover;
          border-bottom: 4px solid #1681ff;
      }
      
      .custom-project-content {
          padding: 30px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
      }
      
      .custom-project-content h3 {
          font-size: 22px;
          font-weight: 700;
          color: #0b1c3c;
          margin-bottom: 12px;
          margin-top: 0;
      }
      
      .custom-project-content p {
          font-size: 15px;
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 20px;
          flex-grow: 1;
      }
      
      .custom-project-tag {
          display: inline-block;
          padding: 6px 12px;
          background: rgba(22, 129, 255, 0.1);
          color: #1681ff;
          font-size: 13px;
          font-weight: 600;
          border-radius: 20px;
          align-self: flex-start;
      }

      .custom-projects-footer {
          text-align: center;
          margin-top: 50px;
      }

      .custom-btn-projects {
          display: inline-block;
          padding: 14px 32px;
          background: #1681ff;
          color: #ffffff !important;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 16px;
          transition: all 0.3s ease;
          box-shadow: 0 10px 20px rgba(22, 129, 255, 0.2);
      }

      .custom-btn-projects:hover {
          background: #0b1c3c;
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(11, 28, 60, 0.2);
      }

      @media (max-width: 768px) {
          .custom-projects-header h2 {
              font-size: 32px;
          }
          .custom-projects-section {
              padding: 60px 15px;
          }
      }
    </style>

    <template id="custom-projects-template">
      <section class="custom-projects-section" id="custom-projects">
        <div class="custom-projects-container">
          <div class="custom-projects-header">
            <h5>Featured Work</h5>
            <h2>OUR RECENT PROJECTS</h2>
          </div>
          
          <div class="custom-projects-grid">
            
            <!-- Project 1 -->
            <div class="custom-project-card">
              <img src="/mep_engineering_hero.png" alt="Corporate HVAC System" class="custom-project-image">
              <div class="custom-project-content">
                <h3>Corporate HVAC System</h3>
                <p>Complete design, load calculation, and turnkey installation of energy-efficient VRF systems for a large-scale corporate IT park, ensuring optimal climate control and indoor air quality.</p>
                <span class="custom-project-tag">Commercial HVAC</span>
              </div>
            </div>
            
            <!-- Project 2 -->
            <div class="custom-project-card">
              <img src="/mep_design_planning.png" alt="Industrial MEP & Fire Safety" class="custom-project-image">
              <div class="custom-project-content">
                <h3>Industrial Fire Safety & MEP</h3>
                <p>Integrated MEP engineering and advanced fire-fighting solutions implemented for a heavy manufacturing facility, strictly adhering to international safety and compliance standards.</p>
                <span class="custom-project-tag">Industrial MEP</span>
              </div>
            </div>
            
            <!-- Project 3 -->
            <div class="custom-project-card">
              <img src="/hvac_engineers_hero.png" alt="Healthcare Ventilation Setup" class="custom-project-image">
              <div class="custom-project-content">
                <h3>Healthcare Ventilation Setup</h3>
                <p>Precision central cooling and specialized ventilation setups installed for a premium hospital, focusing on zero-downtime reliability and critical infection-control airflow management.</p>
                <span class="custom-project-tag">Healthcare Setup</span>
              </div>
            </div>
            
          </div>
          
          <div class="custom-projects-footer">
            <a href="/mep-hvac-solutions.html" class="custom-btn-projects">View All Solutions & Projects</a>
          </div>
          
        </div>
      </section>
    </template>
    `;
    
    document.head.insertAdjacentHTML('beforeend', styleAndTemplate);

    // Function to inject the projects section
    const injectProjectsSection = () => {
        if (document.getElementById('custom-projects')) return; // Already injected

        // Look for the footer or the contact section to insert before it
        let targetElement = document.getElementById('custom-contact');
        
        if (!targetElement) {
            // If contact is not yet injected, find the footer
            const footers = document.getElementsByTagName('footer');
            if (footers.length > 0) {
                targetElement = footers[0];
            }
        }
        
        const template = document.getElementById('custom-projects-template');
        const wrapper = document.createElement('div');
        wrapper.innerHTML = template.innerHTML;
        
        if (targetElement && targetElement.parentNode) {
            targetElement.parentNode.insertBefore(wrapper.firstElementChild, targetElement);
        } else {
            // Fallback: append to main or body
            const main = document.getElementById('main') || document.body;
            main.appendChild(wrapper.firstElementChild);
        }
        
        // Handle scrolling if we navigated here with a hash
        if (!window.__hasScrolledToProjects && window.location.hash === '#custom-projects') {
            window.__hasScrolledToProjects = true;
            setTimeout(() => {
                const el = document.getElementById('custom-projects');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 300); // Wait for DOM layout
        }
    };

    // Function to inject the Projects link into the navbar
    const injectProjectsNavLink = () => {
        // Look for all 'Services' links in the navbars
        const servicesLinks = document.querySelectorAll('a[href="./service"], a[href="/#services"], a[href="/service"]');
        
        servicesLinks.forEach(servicesLink => {
            // Make sure we have a parent container to clone
            if (!servicesLink.parentNode) return;
            const parentContainer = servicesLink.parentNode;
            const grandParent = parentContainer.parentNode;
            if (!grandParent) return;

            // Check if we already injected Projects here
            const existingProjects = grandParent.querySelector('a[href="./#custom-projects"], a[href="/#custom-projects"]');
            if (existingProjects) return; // Already injected in this menu

            // Clone the 'Services' container
            const projectsContainer = parentContainer.cloneNode(true);
            
            // Fix the link href
            const aTag = projectsContainer.querySelector('a');
            if (aTag) {
                aTag.href = window.location.pathname.includes('index.html') || window.location.pathname === '/' ? "./#custom-projects" : "/#custom-projects";
                
                // Fix the text carefully to preserve Framer styling elements
                const pTags = aTag.querySelectorAll('p.framer-text, span, h1, h2, h3, h4, h5, h6');
                let foundText = false;
                pTags.forEach(node => {
                    if (!foundText && node.textContent.trim() === 'Services') {
                        node.textContent = 'Projects';
                        foundText = true;
                    }
                });
                
                // Fallback for direct text node
                if (!foundText) {
                    for (const child of aTag.childNodes) {
                        if (child.nodeType === Node.TEXT_NODE && child.textContent.trim() === 'Services') {
                            child.textContent = child.textContent.replace('Services', 'Projects');
                            foundText = true;
                            break;
                        }
                    }
                }
            }
            
            // Insert it before Services
            grandParent.insertBefore(projectsContainer, parentContainer);
        });
    };

    // Run on DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
        injectProjectsSection();
        injectProjectsNavLink();
        
        // Re-check safely with a MutationObserver to ensure React hasn't wiped our injected section/link
        const observer = new MutationObserver(() => {
            if (!document.getElementById('custom-projects')) {
                injectProjectsSection();
            }
            injectProjectsNavLink();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    });
    
    // Also inject immediately just in case
    injectProjectsSection();
    setTimeout(injectProjectsNavLink, 100);
    setTimeout(injectProjectsNavLink, 500);
    setTimeout(injectProjectsNavLink, 1500);
    
    // And on window load
    window.addEventListener('load', () => {
        injectProjectsSection();
        injectProjectsNavLink();
    });

})();
