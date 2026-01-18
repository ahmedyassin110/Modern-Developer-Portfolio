import {
  RiFacebookLine,
  RiGithubLine,
  RiLinkedinLine,
  RiWhatsappLine,
  RiMailLine,
} from "react-icons/ri";

export const socialData = [
  {
    name: "Facebook",
    link: "https://www.facebook.com/ahmedyassin1900900",
    Icon: RiFacebookLine,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/ahmedyassin-dev/",
    Icon: RiLinkedinLine,
  },
  {
    name: "Github",
    link: "https://github.com/ahmedyassin110/Web-Programming-Portfolio",
    Icon: RiGithubLine,
  },
  {
    name: "WhatsApp",
    link: "https://wa.me/201016707108",
    Icon: RiWhatsappLine,
  },
  {
    name: "Gmail",
    link: "mailto:ahmedyassin1900900@gmail.com",
    Icon: RiMailLine,
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {socialData.map((social, i) => (
        <a
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${social.name === "Github"
            ? "bg-accent rounded-full p-[5px] hover:text-white"
            : "hover:text-accent"
            } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </a>
      ))}
    </div>
  );
};

export default Socials;
