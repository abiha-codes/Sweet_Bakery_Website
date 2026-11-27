// import { Cake, Mail, Phone, MapPin, Instagram, Heart} from "lucide-react"

// const Footer = () => {
//   return (
//     <footer className='bg-white text-gray-800 border-t border-gray-200 overflow-hidden'>
//         <div className='max-w-6xl mx-auto px-4 md:px-8 py-12'>
//             <div className='grid grid-cols-1 md:grid-col-3 gap-8 items-center'>
//                 <div className='text-center md:text-left'>
//                     <div className='flex items-center justify-center md:justify-start gap-2 mb-4'>
//                         <Cake className="w-8 h-6 text-[#b6723c]"/>
//                         <span className="text-2xl font-bold text-gray-900">
//                             Sweet <span className="text-[#b6723c]">Delicious</span>
//                         </span>
//                     </div>
//                     <p className="text-gray-600 text-sm">
//                         Lorem ipsum dolor sit amet consectetur adipisicing elit. Est suscipit laborum maiores officia? Reiciendis omnis adipisci similique corrupti illo, earum labore ratione quas temporibus mollitia iste. Nemo commodi rem maiores.
//                     </p>
//                 </div>
//                 {/* Contact quick info  */}
//                 <div className="text-center">
//                     <div className="space-y-2">
//                         <div className="flex items-center justify-center gap-2">
//                             <Phone className="w-4 h-4 text-[#b6723c]"/>
//                             <span className="text-gray-600">{555} 123-SWEET </span>
//                         </div>
//                         <div className="flex items-center justify-center gap-2">
//                             <Mail className="w-4 h-4 text-[#b6723c]"/>
//                             <span className="text-gray-600"> order@sweetshop.com </span>
//                         </div>
//                         <div className="flex items-center justify-center gap-2">
//                             <MapPin className="w-4 h-4 text-[#b6723c]"/>
//                             <span className="text-gray-600">123 Sweet Street</span>
//                        </div>     
//                     </div>
//                 </div>
//                 {/* socials &hours  */}
//                 <div className="text-center md:text-right">
//                     <div className="flex justify-center md:justify-end gap-4 mb-4">
//                         <a href="#"
//                         className="text-gray-600 hover:text-[#b6723c] transition-colors">
//                             <Instagram className='w-3 h-6'/>
//                         </a>
//                         <a href="#"
//                         className="text-gray-600 hover:text-[#b6723c] transition-colors">
//                             <Facebook className='w-3 h-6'/>
//                         </a>
//                     </div>
//                     <p className="text-gray-500 text-sm">
//                         Open Daily: 8AM - 10PM
//                     </p>
//                 </div>
//             </div>
//         </div>
//         {/* bottom bar  */}
//         <div className="border-t border-gray-300">
//             <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
//                 <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-gray-500">
//                     <p className="flex item-center gap-1">
//                         @2026 SweetDelight. all rihths are reserd<Heart className="w-4 h-4 text-shadow-pink-500 fill-current"/>
//                     </p>
//                     <div className="flex gap-4">
//                         <a href="#" className="hover:text-[#b6723c] transition-colors">
//                             Privacy
//                         </a>
//                           <a href="#" className="hover:text-[#b6723c] transition-colors">
//                             Terms
//                         </a>
//                           <a href="#" className="hover:text-[#b6723c] transition-colors">
//                             contact
//                         </a>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </footer>
//   )
// }

// export default Footer

// import {
//   Cake,
//   Mail,
//   Phone,
//   MapPin,
//   Instagram,
//   Facebook,
//   Heart,
// } from "lucide-react";

// const Footer = () => {
//   return (
//     <footer className="bg-white text-gray-800 border-t border-gray-200 overflow-hidden">
      
//       {/* Main Footer */}
//       <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

//           {/* Logo & Description */}
//           <div className="text-center md:text-left">
//             <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              
//               <Cake className="w-8 h-8 text-[#b6723c]" />

//               <span className="text-2xl font-bold text-gray-900">
//                 Sweet<span className="text-[#b6723c]">Delights</span>
//               </span>

//             </div>

//             <p className="text-gray-600 text-sm leading-6">
//               Lorem ipsum dolor sit amet consectetur adipisicing elit.
//               Est suscipit laborum maiores officia? Reiciendis omnis
//               adipisci similique corrupti illo, earum labore ratione quas
//               temporibus mollitia iste. Nemo commodi rem maiores.
//             </p>
//           </div>


//           {/* Contact Quick Info */}
//           <div className="text-center">
            
//             <div className="space-y-3">

//               {/* Phone */}
//               <div className="flex items-center justify-center gap-2">
//                 <Phone className="w-4 h-4 text-[#b6723c]" />

//                 <span className="text-gray-600 text-sm">
//                   555 123-SWEET
//                 </span>
//               </div>


//               {/* Email */}
//               <div className="flex items-center justify-center gap-2">
//                 <Mail className="w-4 h-4 text-[#b6723c]" />

//                 <span className="text-gray-600 text-sm">
//                   order@sweetshop.com
//                 </span>
//               </div>


//               {/* Address */}
//               <div className="flex items-center justify-center gap-2">
//                 <MapPin className="w-4 h-4 text-[#b6723c]" />

//                 <span className="text-gray-600 text-sm">
//                   123 Sweet Street
//                 </span>
//               </div>

//             </div>
//           </div>


//           {/* Socials & Hours */}
//           <div className="text-center md:text-right">

//             {/* Social Icons */}
//             <div className="flex justify-center md:justify-end gap-4 mb-4">

//               {/* Instagram */}
//               <a
//                 href="#"
//                 aria-label="Instagram"
//                 className="text-gray-600 hover:text-[#b6723c] transition-colors duration-300"
//               >
//                 <Instagram className="w-5 h-5" />
//               </a>


//               {/* Facebook */}
//               <a
//                 href="#"
//                 aria-label="Facebook"
//                 className="text-gray-600 hover:text-[#b6723c] transition-colors duration-300"
//               >
//                 <Facebook className="w-5 h-5" />
//               </a>

//             </div>

//             {/* Opening Hours */}
//             <p className="text-gray-500 text-sm">
//               Open Daily: 8AM - 10PM
//             </p>

//           </div>

//         </div>
//       </div>


//       {/* Bottom Bar */}
//       <div className="border-t border-gray-300">

//         <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">

//           <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">

//             {/* Copyright */}
//             <p className="flex items-center gap-1 text-center">
//               © 2026 SweetDelights. All rights reserved.

//               <Heart className="w-4 h-4 text-pink-500 fill-current" />
//             </p>


//             {/* Bottom Links */}
//             <div className="flex gap-4">

//               <a
//                 href="#"
//                 className="hover:text-[#b6723c] transition-colors duration-300"
//               >
//                 Privacy
//               </a>

//               <a
//                 href="#"
//                 className="hover:text-[#b6723c] transition-colors duration-300"
//               >
//                 Terms
//               </a>

//               <a
//                 href="#contact"
//                 className="hover:text-[#b6723c] transition-colors duration-300"
//               >
//                 Contact
//               </a>

//             </div>

//           </div>
//         </div>
//       </div>

//     </footer>
//   );
// };

// export default Footer;

import {
  Cake,
  Mail,
  Phone,
  MapPin,
  Heart,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 border-t border-gray-200 overflow-hidden">

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

          {/* Logo & Description */}
          <div className="text-center md:text-left">

            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">

              <Cake className="w-8 h-8 text-[#b6723c]" />

              <span className="text-2xl font-bold text-gray-900">
                Sweet
                <span className="text-[#b6723c]">
                  Delights
                </span>
              </span>

            </div>

            <p className="text-gray-600 text-sm leading-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Est suscipit laborum maiores officia? Reiciendis omnis
              adipisci similique corrupti illo, earum labore ratione quas
              temporibus mollitia iste. Nemo commodi rem maiores.
            </p>

          </div>


          {/* Contact Quick Info */}
          <div className="text-center">

            <div className="space-y-3">

              {/* Phone */}
              <div className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4 text-[#b6723c]" />

                <span className="text-gray-600 text-sm">
                  555 123-SWEET
                </span>
              </div>


              {/* Email */}
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4 text-[#b6723c]" />

                <span className="text-gray-600 text-sm">
                  order@sweetshop.com
                </span>
              </div>


              {/* Address */}
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-[#b6723c]" />

                <span className="text-gray-600 text-sm">
                  123 Sweet Street
                </span>
              </div>

            </div>

          </div>


          {/* Socials & Hours */}
          <div className="text-center md:text-right">

            {/* Social Links */}
            <div className="flex justify-center md:justify-end gap-3 mb-4">

             <a
  href="#"
  aria-label="Instagram"
  className="w-10 h-10 rounded-full bg-[#b6723c] text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
>
  <FaInstagram className="w-5 h-5" />
</a>

<a
  href="#"
  aria-label="Facebook"
  className="w-10 h-10 rounded-full bg-[#b6723c] text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
>
  <FaFacebookF className="w-5 h-5" />
</a>
             
            </div>

            <p className="text-gray-500 text-sm">
              Open Daily: 8AM - 10PM
            </p>

          </div>

        </div>

      </div>


      {/* Bottom Bar */}
      <div className="border-t border-gray-300">

        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">

          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">

            {/* Copyright */}
            <p className="flex items-center gap-1 text-center">
              © 2026 SweetDelights. All rights reserved.

              <Heart className="w-4 h-4 text-pink-500 fill-current" />
            </p>


            {/* Links */}
            <div className="flex gap-4">

              <a
                href="#"
                className="hover:text-[#b6723c] transition-colors duration-300"
              >
                Privacy
              </a>

              <a
                href="#"
                className="hover:text-[#b6723c] transition-colors duration-300"
              >
                Terms
              </a>

              <a
                href="#contact"
                className="hover:text-[#b6723c] transition-colors duration-300"
              >
                Contact
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
