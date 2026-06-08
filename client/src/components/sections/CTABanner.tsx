"use client";

export default function CTABanner() {
  return (
    <section className="mx-4 md:mx-auto max-w-5xl my-8 bg-[#1a2332] rounded-xl px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-center md:text-left">
        <h3 className="text-white font-bold text-lg md:text-xl mb-1">
          আপনার পছন্দের টি-শার্ট এখনই অর্ডার করুন
        </h3>
        <p className="text-gray-300 text-sm">
          সেরা কোয়ালিটি, মূল্য সীমা এবং আকর্ষণীয় প্যাক আজকেই সুরক্ষিত করুন।
        </p>
      </div>
      <a
        href="#billing"
        className="bg-[#e07b39] hover:bg-[#c96a2a] text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0"
      >
        অর্ডার করতে চাই
      </a>
    </section>
  );
}
