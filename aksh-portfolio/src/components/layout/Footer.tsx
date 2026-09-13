export default function Footer() {
  return (
    <footer className="footer">
      <span>
        <span className="accent">❯</span> Built by Aksh Aggarwal
      </span>
      <a href="#about">back to top ↑</a>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  );
}
