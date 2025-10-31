<template>
  <header class="bg-gray-900 text-white shadow-lg">
    <div
      class="container mx-auto flex flex-col md:flex-row items-center justify-between p-4"
    >
      <!-- Título -->
      <h1
        class="text-3xl font-extrabold tracking-wide text-yellow-400 mb-3 md:mb-0"
      >
        Menu
      </h1>

      <!-- Navegación -->
      <nav class="flex items-center space-x-8">
        <router-link
          to="/"
          class="hover:text-yellow-400 transition-colors duration-300 text-lg font-medium"
        >
          Inicio
        </router-link>
        <router-link
            to="/coches"
            class="ml-4 hover:text-yellow-400 transition-colors duration-300 text-lg font-medium"
          >
            Coches
          </router-link>
          <router-link
            to="/customers"
            class="ml-4 hover:text-yellow-400 transition-colors duration-300 text-lg font-medium"
          >
            Customers
          </router-link>
          <router-link
            to="/saludo"
            class="ml-4 hover:text-yellow-400 transition-colors duration-300 text-lg font-medium"
          >
            Saludo
          </router-link>

        <!-- Select de Oficios -->
        <div class="relative">
          <select
            v-model="selectedOficio"
            @change="() => $router.push('/oficios/' + selectedOficio)"
            class="appearance-none bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
          >
            <option disabled selected value="">Selecciona Oficio</option>
            <option v-for="(oficio, i) in oficios" :key="i" :value="oficio">
              {{ oficio }}
            </option>
          </select>
          

          <!-- Flecha personalizada -->
          <svg
            class="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </nav>
    </div>
  </header>
</template>

<script>
import ServicioOficios from '@/services/ServiceOficios';


const service = new ServicioOficios()

export default {
  name: "MenuComponent",
  data() {
    return {
      oficios: [],
      selectedOficio: "",
    };
  },
  mounted() {
    service.getOficios().then(result => {
      this.oficios= result
    })
  },
};
</script>

<style scoped>
/* Estilos opcionales adicionales */
select:focus {
  box-shadow: 0 0 0 2px rgba(250, 204, 21, 0.5);
}
</style>
