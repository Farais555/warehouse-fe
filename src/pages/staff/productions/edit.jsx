import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
   showProduction,
   updateProduction,
} from "../../../_services/productions";
import { getProducts } from "../../../_services/products";
import { getUsers } from "../../../_services/auth";

export default function StaffProductionEdit() {
   const { id } = useParams();
   const navigate = useNavigate();
   const [products, setProducts] = useState([]);
   const [users, setUsers] = useState([]);
   const [formData, setFormData] = useState({
      product_id: "",
      quantity: "0",
      production_date: "",
      description: "",
      user_id: "",
      _method: "PUT",
   });

   useEffect(() => {
      const fetchData = async () => {
         const [productsResponse, usersResponse, productionData] =
            await Promise.all([getProducts(), getUsers(), showProduction(id)]);

         setProducts(productsResponse.data);
         setUsers(usersResponse.data ? usersResponse.data : usersResponse);
         setFormData({
            product_id: productionData.product_id || "",
            quantity: productionData.quantity || "0",
            production_date: productionData.production_date || "",
            description: productionData.description || "",
            user_id: productionData.user_id || "",
            _method: "PUT",
         });
      };

      fetchData();
   }, [id]);

   const getUserName = (id) => {
      const user = users.find((user) => user.id === id);
      return user ? user.name : "Unknown User";
   };

   const handleChange = (e) => {
      const { name, value } = e.target;

      setFormData({
         ...formData,
         [name]: value,
      });
   };

   const handleSubmit = async (e) => {
      e.preventDefault();

      try {
         const payload = {
            product_id: formData.product_id,
            quantity: formData.quantity,
            production_date: formData.production_date,
            description: formData.description,
            user_id: formData.user_id,
            _method: formData._method,
         };

         await updateProduction(id, payload);
         navigate("/staff/productions");
      } catch (error) {
         console.log(error);
         alert("Error update production");
      }
   };

   return (
      <>
         <section className="bg-white dark:bg-gray-900">
            <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">
               <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
                  Edit Production
               </h2>
               <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">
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
                           htmlFor="production_date"
                           className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                           production_date
                        </label>
                        <input
                           type="date"
                           name="production_date"
                           id="production_date"
                           value={formData.production_date}
                           onChange={handleChange}
                           className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                           placeholder="e.g. 20"
                           readOnly
                        />
                     </div>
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

                     <div className="w-full">
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                           Petugas
                        </label>
                        <p className="text-gray-700 dark:text-gray-300 p-2.5 bg-gray-100 rounded-lg">
                           {getUserName(formData.user_id)}
                        </p>
                        <input
                           type="hidden"
                           name="user_id"
                           value={formData.user_id}
                        />
                     </div>

                     <div className="sm:col-span-2">
                        <label
                           htmlFor="description"
                           className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                        >
                           Description
                        </label>
                        <textarea
                           id="description"
                           name="description"
                           value={formData.description}
                           onChange={handleChange}
                           rows="6"
                           className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                           placeholder="Write a description of the book here..."
                        ></textarea>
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
