import { BrowserRouter, Route, Routes } from "react-router-dom";
import StaffLayout from "./layouts/staff";
import Home from "./pages/staff";
import Login from "./pages/auth/login";
import AdminLayout from "./layouts/admin";
import Dashboard from "./pages/admin";
import AdminProducts from "./pages/admin/products";
import AdminStores from "./pages/admin/stores";
import AdminWarehouses from "./pages/admin/warehouses";
import AdminIncomes from "./pages/admin/incomes";
import AdminSells from "./pages/admin/sells";
import AdminProductions from "./pages/admin/productions";
import AdminUsers from "./pages/admin/users";
import StaffProducts from "./pages/staff/product";
import StaffStores from "./pages/staff/stores";
import StaffWarehouses from "./pages/staff/warehouses";
import StaffProductions from "./pages/staff/productions";
import StaffSells from "./pages/staff/sells";
import StaffIncomes from "./pages/staff/incomes";
import ProductCreate from "./pages/admin/products/create";
import ProductEdit from "./pages/admin/products/edit";
import StoreEdit from "./pages/admin/stores/edit";
import StoreCreate from "./pages/admin/stores/create";
import ProductionCreate from "./pages/admin/productions/create";
import ProductionEdit from "./pages/admin/productions/edit";
import SellCreate from "./pages/admin/sells/create";
import SellEdit from "./pages/admin/sells/edit";
import IncomeCreate from "./pages/admin/incomes/create";
import IncomeEdit from "./pages/admin/incomes/edit";
import StaffIncomeCreate from "./pages/staff/incomes/create";
import StaffIncomeEdit from "./pages/staff/incomes/edit";
import StaffProductionCreate from "./pages/staff/productions/create";
import StaffProductionEdit from "./pages/staff/productions/edit";
import StaffSellCreate from "./pages/staff/sells/create";
import StaffSellEdit from "./pages/staff/sells/edit";
import UserEdit from "./pages/admin/users/edit";
import UserCreate from "./pages/admin/users/create";

function App() {
   return (
      <>
         <BrowserRouter>
            <Routes>
               {/* default */}

               <Route index element={<Login />} />

               {/* auth */}
               <Route path="login" element={<Login />} />

               {/* admin */}
               <Route path="admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />

                  <Route path="users">
                     <Route index element={<AdminUsers />} />
                     <Route path="create" element={<UserCreate />} />
                     <Route path="edit/:id" element={<UserEdit />} />
                  </Route>

                  <Route path="products">
                     <Route index element={<AdminProducts />} />
                     <Route path="create" element={<ProductCreate />} />
                     <Route path="edit/:id" element={<ProductEdit />} />
                  </Route>

                  <Route path="stores">
                     <Route index element={<AdminStores />} />
                     <Route path="create" element={<StoreCreate />} />
                     <Route path="edit/:id" element={<StoreEdit />} />
                  </Route>

                  <Route path="warehouses">
                     <Route index element={<AdminWarehouses />} />
                  </Route>

                  <Route path="productions">
                     <Route index element={<AdminProductions />} />
                     <Route path="create" element={<ProductionCreate />} />
                     <Route path="edit/:id" element={<ProductionEdit />} />
                  </Route>

                  <Route path="sells">
                     <Route index element={<AdminSells />} />
                     <Route path="create" element={<SellCreate />} />
                     <Route path="edit/:id" element={<SellEdit />} />
                  </Route>

                  <Route path="incomes">
                     <Route index element={<AdminIncomes />} />
                     <Route path="create" element={<IncomeCreate />} />
                     <Route path="edit/:id" element={<IncomeEdit />} />
                  </Route>
               </Route>

               {/* staff */}
               <Route path="staff" element={<StaffLayout />}>
                  <Route index element={<Home />} />

                  <Route path="products">
                     <Route index element={<StaffProducts />} />
                  </Route>

                  <Route path="stores">
                     <Route index element={<StaffStores />} />
                  </Route>

                  <Route path="warehouses">
                     <Route index element={<StaffWarehouses />} />
                  </Route>

                  <Route path="productions">
                     <Route index element={<StaffProductions />} />
                     <Route path="create" element={<StaffProductionCreate />} />
                     <Route path="edit/:id" element={<StaffProductionEdit />} />
                  </Route>

                  <Route path="sells">
                     <Route index element={<StaffSells />} />
                     <Route path="create" element={<StaffSellCreate />} />
                     <Route path="edit/:id" element={<StaffSellEdit />} />
                  </Route>

                  <Route path="incomes">
                     <Route index element={<StaffIncomes />} />
                     <Route path="create" element={<StaffIncomeCreate />} />
                     <Route path="edit/:id" element={<StaffIncomeEdit />} />
                  </Route>
               </Route>
            </Routes>
         </BrowserRouter>
      </>
   );
}

export default App;
