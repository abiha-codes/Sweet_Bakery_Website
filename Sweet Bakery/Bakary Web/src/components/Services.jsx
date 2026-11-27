
import { Truck, Clock, Shield, Heart } from "lucide-react";
import service from "../assets/service.png";

const Services = () => {
  const services = [
    {
      icon: <Truck className="w-7 h-7" />,
      title: "Express Delivery",
      desc: "Fast and reliable delivery right to your doorstep.",
    },
    {
      icon: <Clock className="w-7 h-7" />,
      title: "24/7 Online Store",
       desc: "Order your favorite desserts anytime, anywhere.",
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: "Quality Promise",
       desc: "We always use fresh and high-quality ingredients.",
    },
    {
      icon: <Heart className="w-7 h-7" />,
      title: "Custom Creations",
      desc: "Special cakes and desserts made just for you.",
    },
  ];

  return (
    <section
      id="services"
      className="w-full bg-white py-16 md:py-20 px-4 md:px-8 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto">

        {/* HEADING */}
        <div
          className="text-center mb-10 md:mb-12"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Our{" "}
            <span className="text-[#b6723c]">Premium</span> Services
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Earum voluptates maxime iure recusandae nobis fugiat quaerat.
            Esse.
          </p>
        </div>

        {/* DESKTOP LAYOUT */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:gap-10 items-center">

          {/* LEFT CARDS */}
          <div className="flex flex-col gap-6">

            <ServicesCard
              service={services[0]}
              aos="fade-right"
              delay={200}
            />

            <ServicesCard
              service={services[1]}
              aos="fade-right"
              delay={400}
            />

          </div>

          {/* CENTER IMAGE */}
          <div
            className="flex justify-center items-center"
            data-aos="zoom-in"
            data-aos-delay="300"
            data-aos-duration="1000"
          >
            <div className="relative">

              {/* Glow */}
              <div className="absolute -inset-8 bg-[#e9c39b] rounded-full opacity-20 blur-2xl"></div>

              <img
                src={service}
                alt="Our Services"
                className="
                  relative
                  w-72
                  xl:w-80
                  h-auto
                  object-contain
                  z-10
                  animate-float
                "
              />

            </div>
          </div>

          {/* RIGHT CARDS */}
          <div className="flex flex-col gap-6">

            <ServicesCard
              service={services[2]}
              aos="fade-left"
              delay={200}
            />

            <ServicesCard
              service={services[3]}
              aos="fade-left"
              delay={400}
            />

          </div>
        </div>

        {/* TABLET + MOBILE */}
        <div className="lg:hidden">

          {/* IMAGE */}
          <div
            className="flex justify-center items-center mb-10"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            <div className="relative">

              <div className="absolute -inset-6 bg-[#e9c39b] rounded-full opacity-20 blur-2xl"></div>

              <img
                src={service}
                alt="Our Services"
                className="
                  relative
                  w-56
                  sm:w-64
                  md:w-72
                  h-auto
                  object-contain
                  z-10
                  animate-float
                "
              />

            </div>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">

            {services.map((serviceItem, index) => (
              <ServicesCard
                key={serviceItem.title}
                service={serviceItem}
                aos="fade-up"
                delay={index * 150}
              />
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};


/* SERVICE CARD */

const ServicesCard = ({
  service,
  aos = "fade-up",
  delay = 0,
}) => {
  return (
    <div
      data-aos={aos}
      data-aos-delay={delay}
      data-aos-duration="800"
      data-aos-easing="ease-out-cubic"
      className="
        bg-white
        rounded-2xl
        p-5
        md:p-6
        shadow-md
        hover:shadow-xl
        border-l-4
        border-[#b6723c]
        transition-all
        duration-300
        hover:-translate-y-1
        group
      "
    >

      <div className="flex items-start gap-4">

        {/* ICON */}
        <div
          className="
            w-12
            h-12
            rounded-full
            bg-[#8b5e34]
            text-white
            flex
            items-center
            justify-center
            flex-shrink-0
            group-hover:bg-[#b6723c]
            transition-colors
            duration-300
          "
        >
          {service.icon}
        </div>

        {/* CONTENT */}
        <div className="min-w-0">

          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
            {service.title}
          </h3>

          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            {service.desc}
          </p>

        </div>

      </div>

    </div>
  );
};

export default Services;


