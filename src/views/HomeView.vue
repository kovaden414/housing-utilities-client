<template>
  <div>
    <div class="p-5 mb-4 bg-white rounded-3 shadow-sm">
      <h1>Житлово-комунальні послуги</h1>

      <p class="lead">
        Інформаційна система для реєстрації заявок
        квартиронаймачів та планування комунальних робіт.
      </p>

      <router-link to="/requests/new"
                   class="btn btn-primary">
        Створити заявку
      </router-link>
    </div>

    <div class="row g-3">
      <div class="col-md-6">
        <div class="card p-4 shadow-sm">
          <h5>Усього заявок</h5>
          <h2>{{ requestsCount }}</h2>
          <router-link to="/requests">
            Переглянути заявки
          </router-link>
        </div>
      </div>

      <div class="col-md-6">
        <div class="card p-4 shadow-sm">
          <h5>Заплановано робіт</h5>
          <h2>{{ plannedCount }}</h2>
          <router-link to="/work-plan">
            Переглянути план робіт
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',

  computed: {
    requestsCount() {
      return this.$store.getters.allRequests.length;
    },

    plannedCount() {
      return this.$store.getters.plannedRequests.length;
    }
  }
};
</script>
