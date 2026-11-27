<template>
  <div>
    <h2 class="mb-4">План комунальних робіт</h2>

    <div class="row g-3">
      <div
          v-for="request in plannedRequests"
          :key="request.id"
          class="col-md-6"
      >
        <div class="card shadow-sm h-100">
          <div class="card-body">
            <h5 class="card-title">
              {{ request.workType }}
            </h5>

            <p class="card-text">
              <strong>Квартиронаймач:</strong>
              {{ request.tenant }}
            </p>

            <p>
              <strong>Масштаб:</strong>
              {{ request.scale }}
            </p>

            <p>
              <strong>Дата і час:</strong>
              {{ formatDate(request.preferredTime) }}
            </p>

            <p>
              <strong>Бригада:</strong>
              {{ request.brigade }}
            </p>

            <span class="badge bg-success">
              {{ request.status }}
            </span>
          </div>
        </div>
      </div>

      <div
          v-if="plannedRequests.length === 0"
          class="col-12"
      >
        <div class="alert alert-info">
          Запланованих робіт немає
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WorkPlanView',

  computed: {
    plannedRequests() {
      return this.$store.getters.plannedRequests;
    }
  },

  methods: {
    formatDate(value) {
      return new Date(value).toLocaleString('uk-UA');
    }
  }
};
</script>
