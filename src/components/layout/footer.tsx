import Link from "next/link";
import { Map } from "lucide-react";
import { TwitterIcon, GithubIcon, LinkedinIcon, InstagramIcon } from "./social-icons";

const footerLinks = {
  product: [
    { label: "AI Roadmaps", href: "/#features" },
    { label: "Verified Resources", href: "/#features" },
    { label: "Interview Insights", href: "/#features" },
    { label: "Progress Tracking", href: "/#features" },
    { label: "Trending Companies", href: "/dashboard" },
  ],
  solutions: [
    { label: "For Students", href: "#" },
    { label: "For Universities", href: "#" },
    { label: "For Career Coaches", href: "#" },
    { label: "FAANG Prep", href: "#" },
    { label: "Startup Prep", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "Guides & Tutorials", href: "#" },
    { label: "Community", href: "#" },
    { label: "Success Stories", href: "#" },
    { label: "API Reference", href: "#" },
  ],
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Security", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#191919] border-t border-[#EAEAEA] dark:border-[#2F2F2F]">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12">
          <div className="col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-[#2F3437] dark:bg-white rounded-md flex items-center justify-center">
                <Map className="w-4 h-4 text-white dark:text-[#191919]" />
              </div>
              <span className="text-base font-bold tracking-tight text-[#2F3437] dark:text-white">
                PlacementRoadmap
              </span>
            </Link>
            <p className="text-[15px] text-[#787774] dark:text-[#919191] leading-relaxed max-w-[240px]">
              The precision-engineered preparation platform for the next generation of software engineers.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-[#787774] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                <TwitterIcon size={18} />
              </Link>
              <Link href="#" className="text-[#787774] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                <GithubIcon size={18} />
              </Link>
              <Link href="#" className="text-[#787774] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                <LinkedinIcon size={18} />
              </Link>
              <Link href="#" className="text-[#787774] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                <InstagramIcon size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#2F3437] dark:text-white mb-5">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[14px] text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#2F3437] dark:text-white mb-5">Solutions</h3>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[14px] text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#2F3437] dark:text-white mb-5">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[14px] text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#2F3437] dark:text-white mb-5">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[14px] text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-[#EAEAEA] dark:border-[#2F2F2F] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="#" className="text-xs text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white">Privacy Policy</Link>
            <Link href="#" className="text-xs text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white">Terms of Service</Link>
            <Link href="#" className="text-xs text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white">Cookie Settings</Link>
          </div>
          <p className="text-xs text-[#787774] dark:text-[#919191]">
            &copy; {new Date().getFullYear()} PlacementRoadmap. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
