<template>
  <div class="container-fluid mt-3">
    <div class="card">
      <div class="card-header">
        <header>
          <h2>Final de Agustín Rojas</h2>
        </header>
      </div>

      <div class="card-body">
        <main>
          <Navbar />

          <RouterView />

        </main>
      </div>
    </div>
  </div>
</template>

<script>
  import Navbar from './components/Navbar.vue'


  export default {
    name: 'App',
    components: {
      Navbar,
    }
  }

</script>

<style scoped>
.card-header {
  background-color: rgb(23, 62, 113);
  color: white;
}
</style>
