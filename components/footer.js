class CustomFooter extends HTMLElement {
    connectedCallback() {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
          footer {
            background-color: #1f2937;
            color: white;
            padding: 2rem 1rem;
            text-align: center;
            margin-top: 2rem;
          }
          .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            text-align: left;
          }
          .footer-section h3 {
            font-size: 1.25rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: #e5e7eb;
          }
          .footer-section ul {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          .footer-section li {
            margin-bottom: 0.5rem;
          }
          .footer-section a {
            color: #9ca3af;
            text-decoration: none;
            transition: color 0.2s;
          }
          .footer-section a:hover {
            color: white;
          }
          .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
          }
          .social-links a {
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            background-color: #4b5563;
            border-radius: 50%;
            transition: background-color 0.2s;
          }
          .social-links a:hover {
            background-color: #7c3aed;
          }
          .copyright {
            margin-top: 2rem;
            padding-top: 1rem;
            border-top: 1px solid #374151;
            color: #9ca3af;
            font-size: 0.875rem;
          }
        </style>
        <footer>
          <div class="footer-content">
            <div class="footer-section">
              <h3>BookWorm Haven</h3>
              <p>Your personal library management system for book lovers everywhere.</p>
              <div class="social-links">
                <a href="#"><i data-feather="facebook"></i></a>
                <a href="#"><i data-feather="twitter"></i></a>
                <a href="#"><i data-feather="instagram"></i></a>
              </div>
            </div>
            <div class="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/browse.html">Browse Books</a></li>
                <li><a href="/my-books.html">My Books</a></li>
                <li><a href="/add-book.html">Add Book</a></li>
              </ul>
            </div>
            <div class="footer-section">
              <h3>Help</h3>
              <ul>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div class="copyright">
            &copy; ${new Date().getFullYear()} BookWorm Haven. All rights reserved.
          </div>
        </footer>
      `;
    }
  }
  customElements.define('custom-footer', CustomFooter);