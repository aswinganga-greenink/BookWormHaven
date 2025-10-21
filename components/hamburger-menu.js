class HamburgerMenu extends HTMLElement {
    connectedCallback() {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
          .hamburger {
            display: none;
            cursor: pointer;
            width: 24px;
            height: 24px;
            position: relative;
            z-index: 1000;
          }
          
          .hamburger span {
            display: block;
            position: absolute;
            height: 2px;
            width: 100%;
            background: #4b5563;
            border-radius: 2px;
            transition: all 0.3s ease;
          }
          
          .hamburger span:nth-child(1) {
            top: 0;
          }
          
          .hamburger span:nth-child(2),
          .hamburger span:nth-child(3) {
            top: 8px;
          }
          
          .hamburger span:nth-child(4) {
            top: 16px;
          }
          
          .hamburger.active span:nth-child(1),
          .hamburger.active span:nth-child(4) {
            opacity: 0;
          }
          
          .hamburger.active span:nth-child(2) {
            transform: rotate(45deg);
          }
          
          .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg);
          }
          
          .mobile-menu {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: white;
            z-index: 999;
            padding-top: 80px;
            display: none;
            animation: fadeIn 0.3s ease;
          }
          
          .mobile-menu.active {
            display: block;
          }
          
          .mobile-nav-links {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          
          .mobile-nav-links li {
            padding: 1rem 2rem;
            border-bottom: 1px solid #f3f4f6;
          }
          
          .mobile-nav-links a {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: #4b5563;
            text-decoration: none;
            font-weight: 500;
          }
          
          .mobile-nav-links a:hover {
            color: #7c3aed;
          }
          
          @media (max-width: 768px) {
            .hamburger {
              display: block;
            }
            
            .desktop-nav {
              display: none;
            }
          }
          
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        </style>
        
        <div class="hamburger">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        
        <div class="mobile-menu">
          <ul class="mobile-nav-links">
            <li><a href="/browse.html"><i data-feather="search"></i> Browse</a></li>
            <li><a href="/my-books.html"><i data-feather="book-open"></i> My Books</a></li>
            <li><a href="/add-book.html"><i data-feather="plus-circle"></i> Add Book</a></li>
            <li><a href="/login.html"><i data-feather="log-in"></i> Login</a></li>
          </ul>
        </div>
      `;
  
      const hamburger = this.shadowRoot.querySelector('.hamburger');
      const mobileMenu = this.shadowRoot.querySelector('.mobile-menu');
      
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
      });
  
      // Close menu when clicking on any link
      this.shadowRoot.querySelectorAll('.mobile-nav-links a').forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          mobileMenu.classList.remove('active');
        });
      });
    }
  }
  
  customElements.define('hamburger-menu', HamburgerMenu);