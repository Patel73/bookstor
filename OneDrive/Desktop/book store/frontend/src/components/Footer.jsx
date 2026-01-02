// import React from 'react'

// const Footer = () => {
//   return (
//     <div>
//       <footer className="footer footer-horizontal bg-base-300 text-base-content p-10 mt-4">
//         <nav>
//           <p>Copyright © {new Date().getFullYear()}</p>
//         </nav>
//         <aside className='flex items-end'>
//           <div className="flex flex-col gap-2">
//             <div className="flex items-center gap-2">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="20"
//                 height="20"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="text-base-content"
//               >
//                 <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
//               </svg>
//               <a href="tel:+917387020567" className="link link-hover">+91 7387020567</a>
//             </div>
//             <div className="flex items-center gap-2">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="20"
//                 height="20"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="text-base-content"
//               >
//                 <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
//                 <polyline points="22,6 12,13 2,6"></polyline>
//               </svg>
//               <a href="mailto:mrnadimofficial99@gmail.com" className="link link-hover">mrnadimofficial99@gmail.com</a>
//             </div>
//           </div>
//         </aside>
//       </footer>
//     </div>
//   )
// }

// export default Footer


// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="bg-base-300 text-base-content mt-4">
//       <div
//         className="
//           max-w-screen-2xl mx-auto px-6 py-6
//           flex flex-col md:flex-row
//           md:justify-between
//           items-center
//           gap-4
//         "
//       >
//         {/* COPYRIGHT */}
//         <p className="text-sm text-center md:text-left">
//           Copyright © {new Date().getFullYear()} — All rights reserved
//         </p>

//         {/* CONTACT INFO */}
//         <div className="flex flex-col gap-2 items-center md:items-end">
          
//           <div className="flex items-center gap-2">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
//             </svg>
//             <a href="tel:+917387020567" className="link link-hover">
//               +91 7387020567
//             </a>
//           </div>

//           <div className="flex items-center gap-2">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="18"
//               height="18"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
//               <polyline points="22,6 12,13 2,6" />
//             </svg>
//             <a
//               href="mailto:mrnadimofficial99@gmail.com"
//               className="link link-hover"
//             >
//               mrnadimofficial99@gmail.com
//             </a>
//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



import React from "react";

const Footer = () => {
  return (
    <footer className="bg-base-300 text-base-content mt-4">
      <div className="max-w-screen-2xl mx-auto px-6 py-6 flex justify-between items-center">

        {/* LEFT */}
        <p className="text-sm">
          Copyright © {new Date().getFullYear()} — All rights reserved
        </p>

        {/* RIGHT */}
        <div className="flex flex-col gap-3">

          {/* PHONE */}
          <div className="flex items-center">
            <div className="w-6 flex justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>

            <a href="tel:+917387020567" className="ml-2">
              +91 7387020567
            </a>
          </div>

          {/* EMAIL */}
          <div className="flex items-center">
            <div className="w-6 flex justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>

            <a href="mailto:mrnadimofficial99@gmail.com" className="ml-2">
              mrnadimofficial99@gmail.com
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
