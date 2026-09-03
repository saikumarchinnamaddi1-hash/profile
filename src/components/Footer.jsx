const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <a href="#home" className="logo">
            SK<span>.</span>
          </a>

          <p>Frontend Developer | React.js | Next.js</p>
        </div>

        <p>
          © {new Date().getFullYear()} Sai Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;