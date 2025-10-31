<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div class="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
      <h1 class="text-2xl font-bold mb-4 text-gray-800">Detalles del Empleado</h1>

      <select 
        v-model="empleadoSeleccionado" 
        @change="searchEmpleado"
        class="w-full mb-6 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option disabled value="">Selecciona un empleado</option>
        <option v-for="(empleado, i) in empleados" :key="i" :value="empleado.idEmpleado">
          {{ empleado.apellido }}
        </option>
      </select>

      <div v-if="empleadoSearch" class="bg-gray-50 p-4 rounded shadow">
        <h2 class="text-xl font-semibold mb-2 text-gray-700">Información del Empleado</h2>
        <p class="text-gray-600"><span class="font-medium">ID:</span> {{ empleadoSearch.idEmpleado }}</p>
        <p class="text-gray-600"><span class="font-medium">Apellido:</span> {{ empleadoSearch.apellido }}</p>
        <p class="text-gray-600"><span class="font-medium">Oficio:</span> {{ empleadoSearch.oficio }}</p>
        <p class="text-gray-600"><span class="font-medium">Salario:</span> ${{ empleadoSearch.salario }}</p>
        <p class="text-gray-600"><span class="font-medium">Departamento:</span> {{ empleadoSearch.departamento }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { Global } from '@/Global';
import axios from 'axios';

let url = Global.apiEmpleados;

export default {
  name: 'EmpleadoDetails',
  data() {
    return {
      empleados: [],
      empleadoSeleccionado: '', 
      empleadoSearch: null
    };
  },
  mounted() {
    axios.get(url + 'api/Empleados').then(response => {
      this.empleados = response.data;
    });
  },
  methods: {
    searchEmpleado() {
      if (!this.empleadoSeleccionado) return; 
      axios.get(`${url}api/Empleados/${this.empleadoSeleccionado}`).then(response => {
        this.empleadoSearch = response.data;
      });
    }
  }
};
</script>
