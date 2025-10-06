import { Link as ScrollLink } from "react-scroll";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Footer() {
  return (
    <div id="footer" className="relative overflow-hidden !mt-[96px] !py-[48px] h-[224px] bg-[#333333]/4">
      <div className="absolute left-1/2 translate-x-[-50%] -bottom-[50%] z-10 w-[400px] h-[200px] rounded-full bg-[#aedf33] blur-[60px]"></div>
      <div className="flex justify-between items-center !pb-[32px]">
        
        <div>
          <img src="public/image/logo_footer.ba7c0b9b.svg" alt="Footer Logo" />
        </div>

        {/* Links */}
        <div>
          <ul className="flex gap-[1.25rem] items-center">
            <li className="font-[500] text-[1.25rem] text-[oklch(12.9%_.042_264.695)] cursor-pointer">
              <ScrollLink to="home" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Home</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-[oklch(12.9%_.042_264.695)] cursor-pointer">
              <ScrollLink to="features" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Features</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-[oklch(12.9%_.042_264.695)] cursor-pointer">
              <ScrollLink to="pricing" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Pricing</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-[oklch(12.9%_.042_264.695)] cursor-pointer">
              <ScrollLink to="faq" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Faq</ScrollLink>
            </li>
            <li className="font-[500] text-[1.25rem] text-[oklch(12.9%_.042_264.695)] cursor-pointer">
              <ScrollLink to="contact" smooth={true} duration={600} offset={-120} spy={true} hashSpy={true}>Contact</ScrollLink>
            </li>
          </ul>
        </div>

        <div className="flex gap-3">
          <FacebookIcon className="cursor-pointer hover:text-blue-600 transition" />
          <InstagramIcon className="cursor-pointer hover:text-pink-600 transition" />
          <LinkedInIcon className="cursor-pointer hover:text-blue-500 transition" />
        </div>
      </div>

      <hr className="border-black/20" />

      <div className="flex justify-center items-center !pb-[32px] !pt-[30px]">
        <p className="font-[500]">All rights reserved by Elmo Tech</p>
      </div>
    </div>
  );
}
