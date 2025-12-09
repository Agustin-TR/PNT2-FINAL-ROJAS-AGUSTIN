<template>
  <section class="card shadow-sm">

    <div class="card-body">
      <form class="row gy-3">

        <!-- pesos -->
        <div class="col-12">
          <label class="form-label">Ingrese monto $</label>
          <input
            type="number"
            class="form-control w-25"
            v-model.number="pesos"
          >
        </div>

        <!-- cotizacion + checkbox -->
        <div class="col-12">
          <div class="d-flex align-items-end gap-3">

            <!-- dolar -->
            <div class="flex-column">
              <label class="form-label">Valor del dólar en $</label>
              <input
                type="number"
                class="form-control w-100"
                v-model.number="dolar"
                :disabled="autoUpdate"
              >
            </div>

            <!-- checkbox -->
            <div class="form-check mt-4">
              <input
                class="form-check-input"
                type="checkbox"
                v-model="autoUpdate"
                id="autoCheck"
              >
              <label class="form-check-label" for="autoCheck">
                Auto
              </label>
            </div>

            <!-- timestamp -->
            <div v-if="autoUpdate && timestamp" class="text-muted small mt-4">
              {{ timestamp }}
            </div>

          </div>
        </div>

        <!-- resultado -->
        <div class="col-12">
          <label class="form-label">Valor convertido USD</label>
          <p class="fs-4 fw-semibold">
            {{ resultadoUSD }}
          </p>
        </div>

      </form>
    </div>

  </section>
</template>

<script>
import axios from "axios";

export default {
  name: "Conversor",

  data() {
    return {
      pesos: null,
      dolar: null,
      autoUpdate: false,
      timer: null,
      timestamp: ""
    };
  },

  computed: {
    resultadoUSD() {
      if (!this.pesos || !this.dolar) return "";
      const r = this.pesos / this.dolar;
      return r.toFixed(2);
    }
  },

  watch: {
    autoUpdate(newVal) {
      if (newVal) {
        this.startAutoUpdate();
      } else {
        this.stopAutoUpdate();
      }
    }
  },

  methods: {
    startAutoUpdate() {
      this.getCotizacion(); 
      this.timer = setInterval(() => {
        this.getCotizacion();
      }, 2000);
    },

    stopAutoUpdate() {
      clearInterval(this.timer);
      this.timer = null;
    },

    async getCotizacion() {
      try {
        const url = "https://api.bluelytics.com.ar/v2/latest";
        const resp = await axios.get(url);
        const oficial = resp.data?.oficial?.value_sell;

        if (oficial) {
          this.dolar = oficial;
          this.timestamp = new Date().toLocaleString();
        }
      } catch (err) {
        console.error("Error obteniendo dólar:", err);
      }
    }
  },

  beforeUnmount() {
    this.stopAutoUpdate();
  }
};
</script>

<style scoped>
.form-control {
  border-radius: 8px;
  border-color: black;
}
</style>
