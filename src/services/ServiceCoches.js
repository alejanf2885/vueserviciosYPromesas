import { Global } from "@/Global";
import axios from "axios";

export default class ServiceCoches {
  getCoches() {
    return new Promise(function (resolve) {
      let coches = [];
      let request = "/webresources/coches";
      let url = Global.api + request;
      console.log(url);
      axios.get(url).then((response) => {
        coches = response.data;
        resolve(coches);
      });
    });
  }
}
