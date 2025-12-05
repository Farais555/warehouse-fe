import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../../../_services/products";
import { getStores } from "../../../_services/stores";
import { createSell } from "../../../_services/sells";

export default function StaffSellCreate() {
   const [products, setProducts] = useState([]);
   const [stores, setStores] = useState([]);
   const [currentUserInfo, setCurrentUserInfo] = useState({
      id: null,
      name: "Loading...",
   });
   const [formData, setFormData] = useState({
      product_id: "",
      store_id: "",
      quantity: "0",
      date_sell: "",
      user_id: "",
   });

   const navigate = useNavigate();

   useEffect(() => {
      const fetchData = async () => {
         const [productsData, storesData] = await Promise.all([
            getProducts(),
            getStores(),
         ]);
         setProducts(productsData.data);
         setStores(storesData.data);

         const userInfoString = localStorage.getItem("userInfo");

         if (userInfoString) {
            try {
               const userInfo = JSON.parse(userInfoString);
               setCurrentUserInfo({ id: userInfo.id, name: userInfo.name });

               setFormData((info) => ({
                  ...info,
                  user_id: userInfo.id,
               }));
            } catch (e) {
               console.error("Failed to parse userInfo from localStorage:", e);
               setCurrentUserInfo({ id: null, name: "Error User Data" });
            }
         } else {
            setCurrentUserInfo({ id: null, name: "Login Required" });
         }
      };

      fetchData();
   }, []);

   const handleChange = (e) => {
      const { name, value } = e.target;

      setFormData({
         ...formData,
         [name]: value,
      });
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      if (!formData.user_id) {
         alert(
            "Petugas belum teridentifikasi. Coba muat ulang halaman atau login kembali."
         );
         return;
      }

      try {
         const payload = {
            product_id: formData.product_id,
            store_id: formData.store_id,
            quantity: formData.quantity,
            date_sell: formData.date_sell,
            user_id: formData.user_id,
         };

         await createSell(payload);
         navigate("/staff/sells");
      } catch (error) {
         console.log(error);
         alert("Error creating production");
      }
   };

   return (
      <>
         <section className="bg-white dark:bg-gray-900">
            <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">
               <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
                  Create Data sell
               </h2>
               <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">
                     <div>
                        <label
                           htmlFor="product_id"
                           className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                           product
                        </label>
                        <select
                           id="product_id"
                           name="product_id"
                           value={formData.product_id}
                           onChange={handleChange}
                           className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                        >
                           <option value="">--select product--</option>
                           {products.map((product) => (
                              <option key={product.id} value={product.id}>
                                 {product.name}
                              </option>
                           ))}
                        </select>
                     </div>

                     <div>
                        <label
                           htmlFor="store_id"
                           className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                           store
                        </label>
                        <select
                           id="store_id"
                           name="store_id"
                           value={formData.store_id}
                           onChange={handleChange}
                           className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                        >
                           <option value="">--select store--</option>
                           {stores.map((store) => (
                              <option key={store.id} value={store.id}>
                                 {store.name}
                              </option>
                           ))}
                        </select>
                     </div>

                     <div className="w-full">
                        <label
                           htmlFor="quantity"
                           className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                           quantity
                        </label>
                        <input
                           type="number"
                           name="quantity"
                           id="quantity"
                           value={formData.quantity}
                           onChange={handleChange}
                           className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                           placeholder="e.g. 150000"
                           required
                        />
                     </div>
                     <div className="w-full">
                        <label
                           htmlFor="date_sell"
                           className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                           date_sell
                        </label>
                        <input
                           type="date"
                           name="date_sell"
                           id="date_sell"
                           value={formData.date_sell}
                           onChange={handleChange}
                           className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                           placeholder="e.g. 20"
                        />
                     </div>

                     <div className="w-full">
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                           Petugas
                        </label>
                        <p className="text-gray-700 dark:text-gray-300 p-2.5 bg-gray-100 rounded-lg">
                           {currentUserInfo.name}
                        </p>
                        <input
                           type="hidden"
                           name="user_id"
                           value={formData.user_id}
                        />
                     </div>
                  </div>
                  <div className="flex items-center space-x-4">
                     <button
                        type="submit"
                        className="text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-800"
                     >
                        Save Data
                     </button>
                  </div>
               </form>
            </div>
         </section>
      </>
   );
}
