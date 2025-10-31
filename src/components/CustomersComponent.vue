<template>
  <div>
    <h1>Customers</h1>
    <div class="form">
      <label for="">Buscar por id:</label>
      <input v-model="idSearch" type="text" />
      <button @click="searchById">Buscar</button>
    </div>
    <div class="container" v-if="customerSearch != null">
      <div class="cards">
        <h2>Resultado de busqueda</h2>
        <p><strong>ID:</strong> {{ customerSearch.CustomerID }}</p>
        <p><strong>Company:</strong> {{ customerSearch.CompanyName }}</p>
        <p><strong>Contact:</strong> {{ customerSearch.ContactName }}</p>
        <p><strong>Title:</strong> {{ customerSearch.ContactTitle }}</p>
        <p><strong>Address:</strong> {{ customerSearch.Address }}</p>
        <p><strong>City:</strong> {{ customerSearch.City }}</p>
        <p><strong>Region:</strong> {{ customerSearch.Region }}</p>
        <p><strong>Postal Code:</strong> {{ customerSearch.PostalCode }}</p>
        <p><strong>Country:</strong> {{ customerSearch.Country }}</p>
        <p><strong>Phone:</strong> {{ customerSearch.Phone }}</p>
        <p><strong>Fax:</strong> {{ customerSearch.Fax }}</p>
      </div>
    </div>
  </div>

  <div class="container" v-if="customers.length > 0">
    <div v-for="(customer, i) in customers" :key="i" class="cards">
      <p><strong>ID:</strong> {{ customer.CustomerID }}</p>
      <p><strong>Company:</strong> {{ customer.CompanyName }}</p>
      <p><strong>Contact:</strong> {{ customer.ContactName }}</p>
      <p><strong>Title:</strong> {{ customer.ContactTitle }}</p>
      <p><strong>Address:</strong> {{ customer.Address }}</p>
      <p><strong>City:</strong> {{ customer.City }}</p>
      <p><strong>Region:</strong> {{ customer.Region }}</p>
      <p><strong>Postal Code:</strong> {{ customer.PostalCode }}</p>
      <p><strong>Country:</strong> {{ customer.Country }}</p>
      <p><strong>Phone:</strong> {{ customer.Phone }}</p>
      <p><strong>Fax:</strong> {{ customer.Fax }}</p>
    </div>
  </div>
</template>

<script>
import ServiceCustomers from '@/services/ServiceCustomers';


const serviceCustomers = new ServiceCustomers()

export default {
  name: "CustomersComponent",
  data() {
    return {
      customers: [],
      idSearch: null,
      customerSearch: null,
    };
  },
  methods: {
    searchById() {
      const foundCustomer = this.customers.find(
        (e) => e.CustomerID == this.idSearch
      );

      this.customerSearch = foundCustomer;
      console.log(this.customerSearch);
    },
  },
  mounted() {
    
    serviceCustomers.getCustomers().then((resolve) => {
      this.customers = resolve
      console.log(this.customers)
    })
  },
};
</script>

<style>
.cards {
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin: 15px auto;
  max-width: 400px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  font-family: "Segoe UI", Roboto, sans-serif;
}

.cards:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
}

.cards p {
  margin: 6px 0;
  color: #333;
  font-size: 14px;
}

.cards strong {
  color: #0078d7;
}

.cards:nth-child(even) {
  background: #f9fafc;
}

/* Opcional: diseño en grid si hay muchas tarjetas */
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 20px;
  padding: 20px;
  justify-items: center;
}
</style>
