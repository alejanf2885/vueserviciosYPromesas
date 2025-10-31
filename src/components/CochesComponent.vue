<template>
    <div class="coches-container">
        <div v-for="(coche, i) in coches" :key="i" class="card">
            <img :src="coche.imagen" alt="" class="car-image" />
            <p class="car-title">{{ coche.marca }} {{ coche.modelo }}</p>
        </div>
    </div>
</template>

<style scoped>
.coches-container {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    justify-content: center;
    padding: 24px;
    background: #f5f7fa;
}

.card {
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    padding: 16px;
    width: 220px;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: box-shadow 0.2s;
}

.card:hover {
    box-shadow: 0 4px 16px rgba(0,0,0,0.16);
}

.car-image {
    width: 180px;
    height: 120px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 12px;
    background: #eee;
}

.car-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
    margin: 0;
    text-align: center;
}
</style>

<script>


import ServiceCoches from '@/services/ServiceCoches';

const service = new ServiceCoches();

export default {
  name: "CochesComponent",
  data() {
    return {
      coches: [],
    };
  },
  mounted() {
    service.getCoches().then(result => {
      this.coches = result;
    })
  },
};
</script>

 
