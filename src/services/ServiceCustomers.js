import { Global } from "@/Global"
import axios from "axios"

export default class ServiceCustomers{
    getCustomers() {
        return new Promise(function(resolve){
            let customers = []
            let url = Global.customers

            axios.get(url).then((response)=> {
                customers = response.data
                resolve(customers)
            })
            
        })
    }
}