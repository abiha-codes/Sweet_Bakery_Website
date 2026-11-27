
import category1 from "../assets/category1.png";
import category2 from "../assets/category2.png";
import category3 from "../assets/category3.png";
import category4 from "../assets/category4.png";
import category5 from "../assets/category5.png";

const Category = () => {
  const categories = [
    {
      id: 1,
      name: "Cheesecake",
      count: "03",
      color: "bg-[#fde68a]",
      textColor: "text-[#92400e]",
      image: category1,
    },
    {
      id: 2,
      name: "Cupcake",
      count: "05",
      color: "bg-[#fce7f3]",
      textColor: "text-[#b91c1c]",
      image: category2,
    },
    {
      id: 3,
      name: "Ice Cream",
      count: "20",
      color: "bg-[#bfdbfe]",
      textColor: "text-[#1e3a8a]",
      image: category3,
    },
    {
      id: 4,
      name: "Donuts",
      count: "12",
      color: "bg-[#fecaca]",
      textColor: "text-[#7f1d1d]",
      image: category4,
    },
    {
      id: 5,
      name: "Macaron",
      count: "25",
      color: "bg-[#d1fae5]",
      textColor: "text-[#064e3b]",
      image: category5,
    },
  ];

  return (
    <section
      id="categories"
      className="py-16 md:py-20 bg-[#fffaf5] overflow-hidden scroll-mt-14"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10">

        {/* TITLE */}
        <div
          className="mb-8 md:mb-10"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Popular{" "}
            <span className="text-[#b6723c]">Categories</span>
          </h2>
        </div>

        {/* DESKTOP GRID */}
        <div className="hidden lg:grid grid-cols-3 gap-6">

          {/* LEFT */}
          <div className="flex flex-col gap-6">
            {categories.slice(0, 2).map((cat, index) => (
              <CategoryCard
                key={cat.id}
                cat={cat}
                index={index}
                direction="fade-right"
              />
            ))}
          </div>

          {/* MIDDLE */}
          <IceCreamCard cat={categories[2]} />

          {/* RIGHT */}
          <div className="flex flex-col gap-6">
            {categories.slice(3, 5).map((cat, index) => (
              <CategoryCard
                key={cat.id}
                cat={cat}
                index={index}
                direction="fade-left"
              />
            ))}
          </div>
        </div>

        {/* MOBILE / TABLET */}
        <div className="lg:hidden flex flex-col gap-5">

          {/* Cheesecake */}
          <CategoryCard
            cat={categories[0]}
            index={0}
            direction="fade-right"
          />

          {/* Cupcake */}
          <CategoryCard
            cat={categories[1]}
            index={1}
            direction="fade-left"
          />

          {/* Ice Cream */}
          <IceCreamCard cat={categories[2]} />

          {/* Donuts */}
          <CategoryCard
            cat={categories[3]}
            index={3}
            direction="fade-right"
          />

          {/* Macaron */}
          <CategoryCard
            cat={categories[4]}
            index={4}
            direction="fade-left"
          />
        </div>
      </div>
    </section>
  );
};

  //  NORMAL CATEGORY CARD

const CategoryCard = ({ cat, index, direction }) => {
  return (
    <div
      data-aos={direction}
      data-aos-delay={index * 100}
      data-aos-duration="700"
      className={`
        ${cat.color}
        ${cat.textColor}
        relative
        h-[150px]
        sm:h-[165px]
        rounded-2xl
        p-5
        shadow-md
        hover:shadow-xl
        transition-all
        duration-300
        hover:scale-[1.02]
        overflow-visible
        group
      `}
    >
      {/* TEXT */}
      <div className="relative z-20">

        <p
          className="
            text-lg
            font-bold
            w-10
            h-10
            flex
            items-center
            justify-center
            rounded-full
            bg-[#e9c39b]
          "
        >
          {cat.count}
        </p>

        <p className="text-sm opacity-80 font-bold mt-1">
          Products
        </p>

        <h3 className="text-xl font-bold mt-1">
          {cat.name}
        </h3>
      </div>

      {/* IMAGE */}
      <img
        src={cat.image}
        alt={cat.name}
        className="
          absolute
          right-[-10px]
          bottom-[-10px]

          w-[150px]
          sm:w-[175px]

          object-contain
          opacity-95

          z-10

          transition-transform
          duration-300

          group-hover:scale-110
        "
      />
    </div>
  );
};

  //  ICE CREAM CARD

const IceCreamCard = ({ cat }) => {
  return (
    <div
      data-aos="zoom-in"
      data-aos-duration="900"
      className="
        relative
        bg-[#bfdbfe]
        text-[#1e3a8a]

        rounded-3xl

        shadow-lg
        hover:shadow-2xl

        transition-all
        duration-300

        hover:scale-[1.02]

        group

        h-[330px]
        sm:h-[360px]

        overflow-visible
      "
    >

      {/* TEXT */}
      <div
        className="
          absolute
          left-6
          sm:left-8
          top-1/2
          -translate-y-1/2

          z-20
        "
      >
        <p
          className="
            text-lg
            font-bold
            w-10
            h-10
            flex
            items-center
            justify-center
            rounded-full
            bg-[#e9c39b]
          "
        >
          {cat.count}
        </p>

        <p className="text-sm opacity-80 font-bold mt-2">
          Products
        </p>

        <h3
          className="
            text-3xl
            sm:text-4xl
            font-bold
            mt-1
          "
        >
          {cat.name}
        </h3>
      </div>

      {/* ICE CREAM IMAGE */}
      <img
        src={cat.image}
        alt={cat.name}
        className="
          absolute

          right-[-10px]
          sm:right-[-20px]

          bottom-[-15px]
          sm:bottom-[-20px]

          w-[190px]
          sm:w-[230px]
          md:w-[260px]

          object-contain

          z-10
          opacity-95

          transition-transform
          duration-300

          group-hover:scale-105
        "
      />
    </div>
  );
};

export default Category;