export default function Footer({ cityName }) {
  return (
    <footer className="footer">
      <div className="footerLine">
        <span>© {new Date().getFullYear()} {cityName}</span>
        <span className="muted">Xavi Carbó u1994953</span>
      </div>
    </footer>
  );
}
