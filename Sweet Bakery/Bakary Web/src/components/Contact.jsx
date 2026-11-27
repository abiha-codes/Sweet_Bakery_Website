
import { Clock, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#2d2d2d] py-16 md:py-20 px-4 md:px-8 scroll-mt-20 overflow-hidden"
    >
      <div
        data-aos="zoom-in"
        data-aos-duration="1000"
        data-aos-easing="ease-out-cubic"
        className="w-full max-w-5xl mx-auto bg-[#e9c39b] rounded-3xl md:rounded-4xl shadow-2xl p-6 sm:p-8 md:p-12"
      >
        {/* Heading */}
        <h2
          data-aos="fade-down"
          data-aos-delay="200"
          data-aos-duration="800"
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8 md:mb-10"
        >
          Visit{" "}
          <span className="text-[#b6723c]">Our Shop</span>
        </h2>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          
          {/* Address Card */}
          <div
            data-aos="fade-right"
            data-aos-delay="300"
            data-aos-duration="700"
            className="text-center p-5 sm:p-6 bg-white/50 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-xl"
          >
            <div
              data-aos="zoom-in"
              data-aos-delay="500"
              data-aos-duration="700"
              className="w-12 h-12 bg-[#8b5e34] rounded-full flex items-center justify-center mx-auto mb-3"
            >
              <MapPin className="w-6 h-6 text-white" />
            </div>

            <h3
              data-aos="fade-down"
              data-aos-delay="400"
              data-aos-duration="600"
              className="font-bold text-gray-900 mb-2"
            >
              Address
            </h3>

            <p
              data-aos="fade-up"
              data-aos-delay="500"
              data-aos-duration="500"
              className="text-gray-700 text-sm leading-6"
            >
              123 Sweet
              <br />
              Dessert City, DC 12345
            </p>
          </div>

          {/* Contact Card */}
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="700"
            className="text-center p-5 sm:p-6 bg-white/50 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-xl"
          >
            <div
              data-aos="zoom-in"
              data-aos-delay="600"
              data-aos-duration="700"
              className="w-12 h-12 bg-[#8b5e34] rounded-full flex items-center justify-center mx-auto mb-3"
            >
              <Phone className="w-6 h-6 text-white" />
            </div>

            <h3
              data-aos="fade-down"
              data-aos-delay="500"
              data-aos-duration="600"
              className="font-bold text-gray-900 mb-2"
            >
              Contact
            </h3>

            <p
              data-aos="fade-up"
              data-aos-delay="600"
              data-aos-duration="500"
              className="text-gray-700 text-sm leading-6"
            >
              123 [123 456 789]
              <br />
              hello@sweetshop.com
            </p>
          </div>

          {/* Hours Card */}
          <div
            data-aos="fade-left"
            data-aos-delay="500"
            data-aos-duration="700"
            className="text-center p-5 sm:p-6 bg-white/50 rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-xl"
          >
            <div
              data-aos="zoom-in"
              data-aos-delay="700"
              data-aos-duration="700"
              className="w-12 h-12 bg-[#8b5e34] rounded-full flex items-center justify-center mx-auto mb-3"
            >
              <Clock className="w-6 h-6 text-white" />
            </div>

            <h3
              data-aos="fade-down"
              data-aos-delay="600"
              data-aos-duration="600"
              className="font-bold text-gray-900 mb-2"
            >
              Hours
            </h3>

            <p
              data-aos="fade-up"
              data-aos-delay="700"
              data-aos-duration="500"
              className="text-gray-700 text-sm leading-6"
            >
              Daily: 8AM - 10PM
              <br />
              Weekends: 9AM - 11PM
            </p>
          </div>
        </div>

        {/* Button */}
        <div
          data-aos="flip-up"
          data-aos-delay="800"
          data-aos-duration="800"
          className="text-center mt-8"
        >
          <button className="bg-[#2d2d2d] text-white px-8 py-3 rounded-full hover:bg-[#444] transition-all duration-300 hover:scale-105 shadow-lg">
            Get Directions
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
