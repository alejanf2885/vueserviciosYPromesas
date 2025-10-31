<template>
  <div>
    <h1>Ejemplo</h1>
    <h2>{{ mensaje }}</h2>
  </div>
</template>

<script>

import ServiceEjemplo from '@/services/ServiceEjemplo';


const service = new ServiceEjemplo();
export default {
    name:'ServiciosApi',
    data() {
        return {
            mensaje: ''
        }
    }, mounted() {
        this.mensaje = service.getSaludo('Alejandro')
    }
}
</script>

<style>

</style>