<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <h1 class="text-2xl font-bold mb-6 text-gray-800">
      Empleados del oficio: <span class="text-blue-600">{{ oficio }}</span>
    </h1>

    <table v-if="empleados.length" class="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
      <thead class="bg-blue-600 text-white">
        <tr>
          <th class="py-2 px-4 text-left">ID</th>
          <th class="py-2 px-4 text-left">Apellido</th>
          <th class="py-2 px-4 text-left">Oficio</th>
          <th class="py-2 px-4 text-left">Salario</th>
          <th class="py-2 px-4 text-left">Departamento</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="emp in empleados"
          :key="emp.idEmpleado"
          class="border-b hover:bg-gray-100 transition-colors duration-200"
        >
          <td class="py-2 px-4">{{ emp.idEmpleado }}</td>
          <td class="py-2 px-4">{{ emp.apellido }}</td>
          <td class="py-2 px-4">{{ emp.oficio }}</td>
          <td class="py-2 px-4">{{ emp.salario }}</td>
          <td class="py-2 px-4">{{ emp.departamento }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else class="text-gray-500 mt-4 text-lg">No hay empleados para este oficio.</p>
  </div>
</template>

<script>
import ServiceEmpleados from '@/services/ServiceEmpleados';


const serviceEmpleados = new ServiceEmpleados()
export default {
  name: "OficioEmpleados",
  data() {
    return {
      empleados: [],
      oficio: "",
    };
  },
  methods: {
    loadEmpleados() {
      
      serviceEmpleados.getEmpleados(this.oficio).then(result => {
        this.empleados = result
      })
    
    },
  },
  watch: {
    "$route.params.oficio"(nextVal, oldVal) {
      if (nextVal !== oldVal) {
        this.oficio = nextVal;
        this.loadEmpleados();
      }
    },
  },
  mounted() {
    this.oficio = this.$route.params.oficio;
    this.loadEmpleados();
  },
};

</script>

<style></style>
