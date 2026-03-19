// import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import CoutationImg from "../../../assets/reviewQuote.png";
import Avatar1 from "../../../assets/image-upload-icon.png";
import Avatar2 from "../../../assets/image-upload-icon.png";
import Avatar3 from "../../../assets/image-upload-icon.png";
import { Swiper, SwiperSlide } from "swiper/react";
import TestMonialCard from "./TestMonialCard";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const TestMonials = () => {
  const testimonialsInfo = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "UI Designer",
      image: "https://i.pravatar.cc/100?img=1",
      review:
        "This service is amazing! The team delivered exactly what I needed and the design quality is outstanding.",
    },
    {
      id: 2,
      name: "Michael Brown",
      role: "Frontend Developer",
      image: "https://i.pravatar.cc/100?img=2",
      review:
        "Working with them was a great experience. Everything was fast, clean and professional.",
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "Product Manager",
      image: "https://i.pravatar.cc/100?img=3",
      review:
        "Highly recommended! The project was completed on time and the communication was excellent.",
    },
    {
      id: 4,
      name: "David Wilson",
      role: "Software Engineer",
      image: "https://i.pravatar.cc/100?img=4",
      review:
        "Great support and clean code quality. I will definitely work with them again in the future.",
    },
    {
      id: 5,
      name: "Jessica Taylor",
      role: "Marketing Manager",
      image: "https://i.pravatar.cc/100?img=5",
      review:
        "The design and user experience exceeded our expectations. Very happy with the final result.",
    },
    {
      id: 6,
      name: "Daniel Martinez",
      role: "Startup Founder",
      image: "https://i.pravatar.cc/100?img=6",
      review:
        "Professional team with great communication. The project was delivered perfectly on time.",
    },
  ];
  return (
    <div className="">
      <Swiper
        // install Swiper modules
        modules={[Navigation, Pagination, Scrollbar, A11y]}
        spaceBetween={50}
        slidesPerView={3}
        // navigation
        pagination={{ clickable: true }}
        // scrollbar={{ draggable: true }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log("slide change")}
      >
        {testimonialsInfo.map((item) => (
          <SwiperSlide>
            <TestMonialCard key={item.id} item={item}></TestMonialCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestMonials;
