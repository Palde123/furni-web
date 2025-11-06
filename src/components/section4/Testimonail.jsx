import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import user1 from "../../assets/user-1.jpg";
import user2 from "../../assets/user-2.jpg";
import user3 from "../../assets/user-3.jpg";

const testimonials = [
  {
    text: "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate velit imperdiet dolor tempor tristique.",
    name: "Maria Jones",
    title: "CEO, Co-Founder, XYZ Inc.",
    img: user1,
  },
  {
    text: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Integer convallis volutpat dui quis scelerisque.",
    name: "David Miller",
    title: "CTO, InnovateX",
    img: user2,
  },
  {
    text: "Aliquam erat volutpat. Proin fermentum, felis sit amet efficitur venenatis, mi erat pretium sapien, at fermentum odio sem sit amet arcu.",
    name: "Amelia Hart",
    title: "Product Manager, TechNova",
    img: user3,
  },
];

const Testimonial = () => {
  return (
    <section className="bg-[#eaf5f3]  py-16">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">Testimonials</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={50}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          className="max-w-3xl mx-auto"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center">
                <p className="text-gray-600 text-lg italic leading-relaxed mb-8">
                  “{t.text}”
                </p>

                <img
                  src={t.img}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover mb-4"
                />
                <h3 className="font-bold text-lg">{t.name}</h3>
                <p className="text-gray-500 text-sm pb-20 px-20">{t.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonial;
