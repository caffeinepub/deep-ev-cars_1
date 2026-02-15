import { SiFacebook, SiX, SiInstagram, SiLinkedin, SiYoutube } from 'react-icons/si';

const socialLinks = [
  { icon: SiFacebook, label: 'Facebook', url: '#', color: 'hover:text-[#1877F2]' },
  { icon: SiX, label: 'X (Twitter)', url: '#', color: 'hover:text-foreground' },
  { icon: SiInstagram, label: 'Instagram', url: '#', color: 'hover:text-[#E4405F]' },
  { icon: SiLinkedin, label: 'LinkedIn', url: '#', color: 'hover:text-[#0A66C2]' },
  { icon: SiYoutube, label: 'YouTube', url: '#', color: 'hover:text-[#FF0000]' },
];

export default function SocialIcons() {
  return (
    <div className="flex gap-4">
      {socialLinks.map((social, index) => (
        <a
          key={social.label}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-14 h-14 rounded-full bg-card/50 border border-border/50 hover:border-neon-cyan/50 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/20 ${social.color} hover:scale-125 hover:-translate-y-2 active:scale-95`}
          aria-label={social.label}
        >
          <social.icon className="w-6 h-6" />
        </a>
      ))}
    </div>
  );
}
