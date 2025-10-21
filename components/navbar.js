class CustomNavbar extends HTMLElement {
    connectedCallback() {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
          nav {
            background-color: white;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
            padding: 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: relative;
          }
  .logo {
            color: #7c3aed;
            font-weight: bold;
            font-size: 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }
          .nav-links {
            display: flex;
            gap: 1.5rem;
            list-style: none;
            margin: 0;
            padding: 0;
            align-items: center;
            margin-left: auto; /* Push links to the right */
          }
  @media (max-width: 768px) {
            .nav-links {
              display: none;
            }
          }
          a {
            color: #4b5563;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.2s;
            display: flex;
            align-items: center;
            gap: 0.25rem;
            height: 100%;
          }
  a:hover {
            color: #7c3aed;
          }
        </style>
        <nav>
          <a href="/" class="logo">
            <i data-feather="book"></i>
            BookWorm Haven
          </a>
          
          <ul class="nav-links desktop-nav">
            <li><a href="/browse.html"><i data-feather="search"></i> Browse</a></li>
            <li><a href="/my-books.html"><i data-feather="book-open"></i> My Books</a></li>
            <li><a href="/add-book.html"><i data-feather="plus-circle"></i> Add Book</a></li>
            <li><a href="/login.html"><i data-feather="log-in"></i> Login</a></li>
          </ul>
          
          <hamburger-menu></hamburger-menu>
        </nav>
  `;
    }
  }
  customElements.define('custom-navbar', CustomNavbar);