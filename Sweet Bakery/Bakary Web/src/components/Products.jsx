import product1 from "../assets/product1.png"
import product2 from "../assets/product2.png"
import product3 from "../assets/product3.png"
import product4 from "../assets/product4.png"
import product5 from "../assets/product5.png"
import product6 from "../assets/product6.png"
import product7 from "../assets/product7.png"
import product8 from "../assets/product8.png"

const Products = () => {
   const desserts = [
  { id: 1, tittle: "Vanilla Icecream", price: "$9.99", tag: "New", image: product1 },
  { id: 2, tittle: "Macron Mix", price: "$10.99", tag: "Best", image: product2 },
  { id: 3, tittle: "Brownies", price: "$5.99", tag: "New", image: product3 },
  { id: 4, tittle: "Cheesecake", price: "$4.99", tag: "Hot", image: product4 },
  { id: 5, tittle: "Smore Cuupcake", price: "$8.99", tag: "Hot", image: product5 },
  { id: 6, tittle: "Chocolate Donut", price: "$9.99", tag: "New", image: product6 },
  { id: 7, tittle: "Barry Cake", price: "$6.99", tag: "Best", image: product7 },
  { id: 8, tittle: "Chocolate Cake", price: "$7.99", tag: "Best", image: product8 },
]
  return (
    <section className="py-20 bg-[#2d2d2d] overflow-hidden"
    id="products">
        <div className="container mx-auto px-6 md:px-10">

            {/* Tittle  */}

            <div
            className="flex flex-col md:flex-row justify-between items-center mb-10"
            data-aos='fade-down'
            data-aos-duration='1000'>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                    Our <span className="text-[#e3985a]">Desserts</span>
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                {desserts.map((item, index) => (
                    <div
                    key={item.id}
                    data-aos='fade-up'
                    data-aos-delay={index * 100}
                    data-aos-duration='800'
                    data-aos-easing='ease-out-cubic'
                    className="relative bg-[#fffaf5] rounded-2xl shadow-lg hover:shadow-2xl transition p-5 text-center hover:scale-105 transform duration-300">
                        <span
                        className="absolute top-4 left-4 bg-[#b6723c] text-white text-xs px-3 py-1 rounded-b-full">
                            {item.tag}
                        </span>
                        {/* image  */}
                        <img src={item.image} alt={item.tittle}
                        className="w-[160px] h-[160px] mx-auto object-contain" />

                        {/* tittle and price  */}
                        <h3 className="text-lg font-semibold text-gray-800 mt-4">
                            {item.tittle}
                        </h3>
                        <p className="text[#b6723c] font-bold text-lg mt-2">
                            {item.price}
                        </p>

                        {/* button  */}

                        <button className="mt-4 bg-[#2d2d2d] text-white px-6 py-2 rounded-full hover:bg-[#444] transition hover:scale-105"
                        data-aos='zoom-in'
                        data-aos-delay={index * 100 + 300}
                        data-aos-duration='500'>
                            Order
                        </button>
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Products
