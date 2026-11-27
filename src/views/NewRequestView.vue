<template>
  <div class="row justify-content-center">
    <div class="col-lg-7">
      <div class="card shadow-sm">
        <div class="card-body p-4">
          <h2 class="mb-4">Створення заявки</h2>

          <form @submit.prevent="submitRequest">
            <div class="mb-3">
              <label class="form-label">
                ПІБ квартиронаймача
              </label>

              <input
                  v-model.trim="form.tenant"
                  type="text"
                  class="form-control"
                  required
              >
            </div>

            <div class="mb-3">
              <label class="form-label">
                Вид робіт
              </label>

              <select
                  v-model="form.workType"
                  class="form-select"
                  required
              >
                <option disabled value="">
                  Оберіть вид робіт
                </option>
                <option>Сантехнічні роботи</option>
                <option>Електромонтажні роботи</option>
                <option>Опалення</option>
                <option>Ремонтні роботи</option>
              </select>
            </div>

            <div class="mb-3">
              <label class="form-label">
                Масштаб робіт
              </label>

              <textarea
                  v-model.trim="form.scale"
                  class="form-control"
                  rows="3"
                  required
              ></textarea>
            </div>

            <div class="mb-4">
              <label class="form-label">
                Бажаний час виконання
              </label>

              <input
                  v-model="form.preferredTime"
                  type="datetime-local"
                  class="form-control"
                  required
              >
            </div>

            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-primary">
                Зберегти заявку
              </button>

              <router-link
                  to="/requests"
                  class="btn btn-outline-secondary"
              >
                Скасувати
              </router-link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NewRequestView',

  data() {
    return {
      form: {
        tenant: '',
        workType: '',
        scale: '',
        preferredTime: ''
      }
    };
  },

  methods: {
    submitRequest() {
      this.$store.dispatch('addRequest', {
        ...this.form
      });

      this.$router.push('/requests');
    }
  }
};
</script>
