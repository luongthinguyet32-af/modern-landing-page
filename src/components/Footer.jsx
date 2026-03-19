"use client";

import { useTheme } from "next-themes";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <footer
      className="py-12 transition-colors duration-300"
      style={{
        backgroundColor: isDark ? "#0a0a0a" : "#ffffff",
        color: isDark ? "#ffffff" : "#171717",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-2">Modern Landing</h1>
            <p className="max-w-sm opacity-70">
              Tạo trải nghiệm web hiện đại, đẹp mắt và tối ưu hóa hiệu suất.
            </p>
          </div>


          <div className="flex space-x-4 mt-4 md:mt-0">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="p-2 rounded-full transition"
                style={{
                  backgroundColor: isDark ? "#1f1f1f" : "#e5e5e5",
                  color: isDark ? "#ffffff" : "#171717",
                }}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
          {[
            { title: "Sản phẩm", links: ["Landing Page", "Templates", "Components"] },
            { title: "Công ty", links: ["Về chúng tôi", "Blog", "Sự kiện"] },
            { title: "Hỗ trợ", links: ["Liên hệ", "FAQ", "Chính sách"] },
            { title: "Theo dõi", links: ["Facebook", "Twitter", "Instagram"] },
          ].map((col, idx) => (
            <div key={idx}>
              <h3 className="font-semibold mb-2">{col.title}</h3>
              <ul className="space-y-1">
                {col.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="transition-opacity hover:opacity-80"
                      style={{ color: isDark ? "#ffffff" : "#171717" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="border-t pt-6 text-center text-sm opacity-70"
          style={{ borderColor: isDark ? "#333" : "#ccc" }}
        >
          © {new Date().getFullYear()} Modern Landing. All rights reserved.
        </div>
      </div>
    </footer>
  );
}