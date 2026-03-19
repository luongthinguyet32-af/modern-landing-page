"use client";
import { motion } from "framer-motion";
import { Zap, Shield, Smartphone, Globe, Layers, Headphones } from "lucide-react";

const features = [
  { icon: <Zap size={32} />, title: "Tốc độ chớp nhoáng", desc: "Tối ưu hóa SEO và tốc độ tải trang đạt 100 điểm Google PageSpeed." },
  { icon: <Shield size={32} />, title: "Bảo mật tuyệt đối", desc: "Hệ thống mã hóa chuẩn ngân hàng, bảo vệ dữ liệu khách hàng an toàn." },
  { icon: <Smartphone size={32} />, title: "Responsive 100%", desc: "Giao diện hoàn hảo trên mọi thiết bị từ Mobile, Tablet đến Desktop." },
  { icon: <Globe size={32} />, title: "Tên miền tùy chỉnh", desc: "Kết nối tên miền riêng của bạn chỉ với 1 click chuột đơn giản." },
  { icon: <Layers size={32} />, title: "Không giới hạn", desc: "Tạo không giới hạn số trang, số lượng băng thông cho dự án." },
  { icon: <Headphones size={32} />, title: "Hỗ trợ 24/7", desc: "Đội ngũ chuyên gia luôn sẵn sàng giải đáp mọi thắc mắc của bạn." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">Tính năng nổi bật</h2>
          <p className="text-lg opacity-70">
            Mọi thứ bạn cần để khởi chạy website thành công đều có sẵn tại đây.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-8 rounded-3xl bg-[var(--background)] border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feat.title}</h3>
              <p className="opacity-70 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}