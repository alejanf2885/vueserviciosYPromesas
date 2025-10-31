import { Global } from "@/Global"
import axios from "axios"

export default class ServiceEmpleados {
    getEmpleados(oficio){
        return new Promise(function(resolve){

            let empleados = []
            let url = Global.apiEmpleados
            let request = `api/Empleados/EmpleadosOficio/${oficio}`

            console.log(url+request)
            axios.get(url+request).then((response) => {
                empleados = response.data
                resolve(empleados)
            })
        })
    }
}