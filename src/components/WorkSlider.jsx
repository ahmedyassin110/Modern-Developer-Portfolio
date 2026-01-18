import { BsArrowRight } from "react-icons/bs";
import { Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const workSlides = {
  slides: [
    {
      images: [
        {
          title: "Dashboard User Admin",
          path: "/project-dashboard.png",
          link: "https://ahmedyassen-dashboard-user-admin.netlify.app",
        },
        {
          title: "Fitzone",
          path: "/project-fitness.png",
          link: "https://ahmedyassen-fitzone.netlify.app",
        },
        {
          title: "FoodVibes",
          path: "/project-food.png",
          link: "https://ahmedyassen-foodvibes.netlify.app",
        },
        {
          title: "AI Code Academy",
          path: "/project-ai-academy.png",
          link: "https://ahmedyassen-ai-code-academy.netlify.app",
        },
        {
          title: "Ecommerce Landing Page",
          path: "/project-ecommerce.png",
          link: "https://ahmedyassen-ecomerce-landing-page.netlify.app",
        },
      ],
    },
  ],
};

const WorkSlider = () => {
  return (
    <Swiper
      spaceBetween={10}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className="h-[400px] sm:h-[480px]"
    >
      {workSlides.slides.map((slide, i) => (
        <SwiperSlide key={i}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-full">
            {slide.images.map((image, imageI) => (
              <div
                className="relative rounded-lg overflow-hidden flex items-center justify-center group bg-[#4a22bd]/10"
                key={imageI}
              >
                <div className="flex items-center justify-center relative overflow-hidden group w-full h-full">
                  {/* image */}
                  <img
                    src={image.path}
                    alt={image.title}
                    className="object-cover w-full h-full transform group-hover:scale-110 transition-all duration-500"
                  />

                  {/* overlay gradient */}
                  <div
                    className="absolute inset-0 bg-gradient-to-l from-transparent via-[#e838cc] to-[#4a22bd] opacity-0 group-hover:opacity-80 transition-all duration-700 pointer-events-none"
                    aria-hidden
                  />

                  {/* title */}
                  <div className="absolute bottom-0 translate-y-full group-hover:-translate-y-5 group-hover:xl:-translate-y-10 transition-all duration-300 pointer-events-none">
                    <div className="flex items-center gap-x-2 text-[10px] xl:text-[13px] tracking-[0.2em]">
                      {/* title part 1 */}
                      <div className="delay-100 uppercase font-bold text-accent">
                        {image.title}
                      </div>
                      {/* title part 2 */}
                      <div className="translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                        LIVE
                      </div>
                      {/* icon */}
                      <div className="text-xl translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                        <BsArrowRight aria-hidden />
                      </div>
                    </div>
                  </div>

                  {/* Link wrapper for the whole card */}
                  <a
                    href={image.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="absolute inset-0 z-10"
                    aria-label={`View ${image.title} project live`}
                  />
                </div>
              </div>
            ))}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WorkSlider;
