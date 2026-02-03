export default function FloatingButtons() {
  return (
    <>
      {/* WhatsApp Button - Bottom Left */}
      <a
        href="/add-group"
        className="float-btn whatsapp-float"
        title="Add WhatsApp Group"
      >
        <i className="fa-brands fa-whatsapp"></i>
        <span>Join WhatsApp</span>
      </a>

      {/* Telegram Button - Bottom Right */}
      <a
        href="/telegram"
        className="float-btn telegram-float"
        title="Join Telegram Groups"
      >
        <i className="fa-brands fa-telegram"></i>
        <span>Add Telegram</span>
      </a>
    </>
  );
}
