import { createRouter, createWebHistory } from "vue-router";
import CustomersComponent from "./components/CustomersComponent.vue";
import EmpleadoDetails from "./components/EmpleadoDetails.vue";
import OficiosEmpleados from "./components/OficiosEmpleados.vue";
import ServiciosApi from "./components/ServiciosApi.vue";
import CochesComponent from "./components/CochesComponent.vue";




const myRoutes = [
    {path:'/', component:EmpleadoDetails},
    {path:'/coches', component:CochesComponent},
    {path:'/customers', component:CustomersComponent},
    {path:'/oficios/:oficio', component:OficiosEmpleados},
    {path:'/saludo', component:ServiciosApi},
 
    
]


const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router;