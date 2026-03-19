"use client";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Cột Nội dung */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-semibold text-sm mb-6 bg-[var(--background)] text-[var(--foreground)]">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-ping bg-[var(--background)] text-[var(--foreground)]"></span>
              Phiên bản 2.0 đã ra mắt
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
              Xây dựng Website{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Tuyệt Đỉnh
              </span>
            </h1>

            <p className="text-lg opacity-70 mb-8 max-w-xl">
              Giải pháp toàn diện giúp bạn tạo Landing Page chuyển đổi cao chỉ trong vài phút. Không cần code phức tạp.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-indigo-700 hover:scale-105 transition-all shadow-xl shadow-indigo-500/30bg-[var(--background)] text-[var(--foreground)]">
                Dùng thử miễn phí <ArrowRight size={20} />
              </button>

              <button className="flex items-center justify-center gap-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all bg-[var(--background)] text-[var(--foreground)]">
                <PlayCircle size={20} /> Xem Video
              </button>
            </div>
          </motion.div>

          {/* Cột Hình ảnh */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <image
              src="https://www.bing.com/images/search?view=detailV2&ccid=FsznqNR7&id=4C673AAA396A7CCE950034BE82651E64CC574BCE&thid=OIP.FsznqNR7i0uD_VKZAaOkNwHaEy&mediaurl=https%3a%2f%2fimg.freepik.com%2fpremium-vector%2fcomprehensive-analytics-dashboard-ui-with-diverse-data-visualization-user-interface-analytics-dashboard-featuring-variety-graphs-charts-efficient-data-management-monitoring_924480-25.jpg%3fw%3d2000&cdnurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.16cce7a8d47b8b4b83fd529901a3a437%3frik%3dzktXzGQeZYK%252bNA%26pid%3dImgRaw%26r%3d0&exph=1292&expw=2000&q=dashboard&FORM=IRPRST&ck=A128D2ED1B8866BED3F4B3E31D5AB62F&selectedIndex=0&itb=0"
              alt="Dashboard"
              className="rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 relative z-10"
            />

            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 blur-3xl opacity-30 -z-10 rounded-full transform translate-x-10 translate-y-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}