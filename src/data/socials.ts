import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { gmailLink, site, whatsappLink } from "@/lib/site";

export const socials = [
    { label: "GitHub", href: site.socials.github, icon: FaGithub },
    { label: "LinkedIn", href: site.socials.linkedin, icon: FaLinkedin },
    { label: "Email", href: gmailLink(), icon: Mail },
    { label: "WhatsApp", href: whatsappLink(), icon: FaWhatsapp },
];
