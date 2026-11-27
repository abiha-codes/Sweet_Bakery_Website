import { Cake } from "lucide-react"
import { Heart } from "lucide-react"
import { Star } from "lucide-react"
import about1 from "../assets/about1.jpg"
import about2 from "../assets/about2.jpg"

const About = () => {
  return (
    <div className="min-h-screen bg-[#2d2d2d] py-20 px-4 overflow-hidden" id="about">
      <section className="flex items-center justify-center rounded-4xl mb-20">
        <div 
        data-aos='zoom-in'
        data-aos-duration='1200'
        data-aos-esasing='ease-out-cubic'
        className="realative w-full max-w-6xl bg-[#e9c39b] rounded-4xl shadow-2xl flex flex-col lg:flex-row items-center justify-between overflow-hidden p-8 md:p-16">
           {/* Text Content */}
           <div className="max-w-lg text-center lg:text-left space-y-6 z-10 lg:mr-8">
            <p
            data-aos='fade-down'
            data-aos-delay='300'
            data-aos-duration='800'
            className="uppercase tracking-widest text-[#8b5e34] font-semibold">
                Sweet Beginnings
            </p>
            <div 
            data-aos='fade-right'
            data-aos-delay='500'>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Our <span className="text-[#b6723c]">
                        Delicious
                    </span> Story
                </h1>
            </div>
            <div className="space-y-4 text-gray-700">
                <p
                data-aos='fade-up'
                data-aos-delay='700'
                data-aos-duration='leading-relaxed'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum sunt eligendi ab obcaecati ipsa ullam voluptatibus animi harum molestias ad rem officiis consequatur ex perferendis suscipit quaerat repellat, quam iste.
                    Reiciendis voluptates ex natus porro odit tempore! Perferendis, molestiae? Provident blanditiis, fugit molestiae reiciendis neque odit ipsum architecto asperiores. Rem qui reiciendis aut neque quo, iusto magni aspernatur! Harum.
                </p>
                <p
                data-aos='fade-up'
                data-aos-delay='900'
                data-aos-duration='800'
                className="leading-relaxed"
                >
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam sunt minus sit commodi esse quisquam excepturi unde nostrum vero assumenda aut veritatis, ad quod voluptatibus eaque maxime error repudiandae cupiditate?
                </p>
            </div>
            <div
            data-aos='fade-up'
            data-aos-delay='1100'
            data-aos-duration='600'
            className="flex flex-wrap gap-4 pt-4">
                <div
                data-aos='flip-left'
                data-aos-delay='1200'
                className="flex items-center gap-2">
                    <Cake className='w-5 h-5 text-[#8b5e24]'/>
                    <span className="text-gray-700">
                        Fresh Daily
                    </span>
                </div>
                <div
                data-aos='flip-left'
                data-aos-delay='1300'
                className="flex items-center gap-2">
                    <Heart className='w-5 h-5 text-[#8b5e24]' />
                    <span className="text-gray-700">
                        Handcrafted
                    </span>
                </div>
                <div
                 data-aos='flip-left'
                data-aos-delay='1300'
                className="flex items-center gap-2">
                    <Star className='w-5 h-5 text-[#8b5e24]' />
                    <span className="text-gray-700">
                        Award Winning
                    </span>
                </div>
            </div>
           </div>
           {/* images  */}
           <div className="relative mt-8 lg:mt-0">
            <div className="grid grid-cols-2 gap-4">
                <div
                data-aos='fade-left'
                data-aos-delay='600'
                data-aos-duration='1000'
                className="relative transform rotate-2">
                    <img src={about1} alt="Sweets"
                    className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover border-4 border-white hover:scale-105 transition-transform duration-300" />
                </div>
                 <div
                data-aos='fade-left'
                data-aos-delay='600'
                data-aos-duration='1000'
                className="relative transform rotate-2 mt-8">
                    <img src={about2} alt="Sweets"
                    className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover border-4 border-white hover:scale-105 transition-transform duration-300" />
                </div>
            </div>
           </div>
        </div>
      </section>
    </div>
  )
}

export default About
