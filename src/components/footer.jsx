export default function Footer() {
   return (
      <>
         <footer className="fixed bottom-0 left-0 w-full z-50  bg-white py-3 px-4 dark:bg-gray-900">
            <div className="mx-auto max-w-screen-xl text-center">
               {/* <ul className="flex flex-wrap justify-center items-center mb-6 text-gray-900 dark:text-gray-800">
                  <li>
                     <a href="#" className="mr-4 hover:underline md:mr-6 ">
                        About
                     </a>
                  </li>
                  <li>
                     <a href="#" className="mr-4 hover:underline md:mr-6">
                        Premium
                     </a>
                  </li>
                  <li>
                     <a href="#" className="mr-4 hover:underline md:mr-6 ">
                        Campaigns
                     </a>
                  </li>
                  <li>
                     <a href="#" className="mr-4 hover:underline md:mr-6">
                        Blog
                     </a>
                  </li>
                  <li>
                     <a href="#" className="mr-4 hover:underline md:mr-6">
                        Affiliate Program
                     </a>
                  </li>
                  <li>
                     <a href="#" className="mr-4 hover:underline md:mr-6">
                        FAQs
                     </a>
                  </li>
                  <li>
                     <a href="#" className="mr-4 hover:underline md:mr-6">
                        Contact
                     </a>
                  </li>
               </ul> */}
               <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
                  ©{" "}
                  <a href="#" className="hover:underline">
                     2025
                  </a>
                  . All Rights Reserved.
               </span>
            </div>
         </footer>
      </>
   );
}
