export default function GroupCard({ group }) {
  const isWhatsapp = group.platform === "whatsapp";

  return (
    <div className="card">
      <div className="card-header">
        <span className={`badge ${group.platform}`}>
          <i
            className={`fa-brands ${
              isWhatsapp ? "fa-whatsapp" : "fa-telegram"
            }`}
          ></i>
          {isWhatsapp ? " WhatsApp" : " Telegram"}
        </span>
      </div>

      <h3>{group.name}</h3>

      <p className="meta">
        {group.category} • {group.country} • {group.language}
      </p>

      <a className="join-btn" href={group.link} target="_blank">
        <i
          className={`fa-brands ${
            isWhatsapp ? "fa-whatsapp" : "fa-telegram"
          }`}
        ></i>
        {" "}Join Group
      </a>
    </div>
  );
}
