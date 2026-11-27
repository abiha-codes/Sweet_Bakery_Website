
import cake from "../assets/cake.png"

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#2d2d2d] pt-24 px-4 sm:px-6 md:px-8 overflow-hidden">

      <div
        data-aos="zoom-in"
        data-aos-duration="1500"
        className="relative w-full max-w-6xl bg-[#e9c39b] rounded-4xl shadow-2xl
        flex flex-col md:flex-row items-center
        overflow-hidden
        px-6 sm:px-8 md:px-10 lg:px-16
        py-10 md:py-0
        md:h-[580px]">

        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2 text-center md:text-left z-10">

          <p
            data-aos="fade-down"
            data-aos-delay="300"
            data-aos-easing="ease-out-cubic"
            className="uppercase tracking-widest text-[#8b5e34] font-semibold mb-4">
            Desserts
          </p>

          <div
            data-aos="fade-right"
            data-aos-delay="500">
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">

              Homemade Cakes with{" "}

              <span
                data-aos="fade-right"
                data-aos-delay="700"
                className="text-[#b6723c] block">
                Delicious Flavours
              </span>

            </h1>
          </div>

          <p
            data-aos="fade-up"
            data-aos-delay="900"
            className="text-gray-600 mt-6 max-w-xl mx-auto md:mx-0 text-sm sm:text-base leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Ducimus inventore nisi optio a perferendis eos, ut iure nam
            exercitationem neque at vel.
          </p>

          <div
            data-aos="flip-up"
            data-aos-delay="1100"
            className="mt-6">
            <button
              className="bg-[#2d2d2d] text-white px-8 py-3 rounded-full
              hover:bg-[#444] transition-all duration-300
              hover:scale-105 shadow-lg">
              Order Now
            </button>
          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 relative flex justify-center md:justify-end items-center mt-8 md:mt-0">

          <div
            data-aos="fade-left"
            data-aos-delay="700"
            data-aos-duration="1500"
            data-aos-easing="ease-out-cubic"
            className="relative flex items-center justify-center">

            <img
              src={cake}
              alt="Cake"
              className="w-[260px] sm:w-[320px] md:w-[420px] lg:w-[460px] max-h-[400px] sm:max-h-[450px] md:max-h-[520px] object-contain drop-shadow-2xl animate-float" />

          </div>

        </div>

      </div>
      
    </section>
  )
}

export default Hero