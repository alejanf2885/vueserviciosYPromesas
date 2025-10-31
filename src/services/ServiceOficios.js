import { Global } from "@/Global";
import axios from "axios";

export default class ServicioOficios {
  getOficios() {
    return new Promise(function (resolve) {
        let oficios = []
        let request = "api/Empleados/oficios"
        let url = Global.apiEmpleados;
        axios.get(url+request).then((response) => {
            oficios = response.data
            resolve(oficios)
        })


     
    });
  }
}
