import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "../constants/contact";

function WhatsappButton() {
  return (
    <a
      href={WHATSAPP_URL}
      className="whatsapp-float"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsappButton;
