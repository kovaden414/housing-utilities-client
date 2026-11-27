
<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Список заявок</h2>

      <router-link
          to="/requests/new"
          class="btn btn-primary"
      >
        + Додати заявку
      </router-link>
    </div>

    <div v-if="error" class="alert alert-warning">
      {{ error }}
    </div>

    <div class="card shadow-sm">
      <div class="card-body table-responsive">
        <table class="table table-striped align-middle">
          <thead>
          <tr>
            <th>ID</th>
            <th>Квартиронаймач</th>
            <th>Вид робіт</th>
            <th>Масштаб</th>
            <th>Бажаний час</th>
            <th>Статус</th>
            <th>Дії</th>
          </tr>
          </thead>

          <tbody>
          <tr
              v-for="request in requests"
              :key="request.id"
          >
            <td>{{ request.id }}</td>
            <td>{{ request.tenant }}</td>
            <td>{{ request.workType }}</td>
            <td>{{ request.scale }}</td>
            <td>{{ formatDate(request.preferredTime) }}</td>

            <td>
                <span
                    class="badge"
                    :class="request.status === 'Запланована'
                    ? 'bg-success'
                    : request.status === 'Виконана'
                    ? 'bg-secondary'
                    : 'bg-warning text-dark'"
                >
                  {{ request.status }}
                </span>
            </td>

            <td class="text-nowrap">
              <button
                  class="btn btn-sm btn-outline-primary me-2"
                  @click="editRequest(request)"
              >
                Редагувати
              </button>

              <button
                  class="btn btn-sm btn-outline-danger"
                  @click="removeRequest(request)"
              >
                Видалити
              </button>
            </td>
          </tr>

          <tr v-if="requests.length === 0">
            <td colspan="7" class="text-center py-4">
              Заявок поки немає
            </td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Форма редагування заявки -->
    <div
        v-if="editingRequest"
        ref="editPanel"
        class="card shadow-sm mt-4"
    >
      <div class="card-body p-4">
        <h3 class="mb-4">
          Редагування заявки №{{ editingRequest.id }}
        </h3>

        <form @submit.prevent="saveEdit">
          <div class="mb-3">
            <label class="form-label">
              Квартиронаймач
            </label>

            <input
                v-model.trim="editingRequest.tenant"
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
                v-model="editingRequest.workType"
                class="form-select"
                required
            >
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
                v-model.trim="editingRequest.scale"
                class="form-control"
                rows="3"
                required
            ></textarea>
          </div>

          <div class="mb-3">
            <label class="form-label">
              Бажаний час
            </label>

            <input
                v-model="editingRequest.preferredTime"
                type="datetime-local"
                class="form-control"
                required
            >
          </div>

          <div class="mb-3">
            <label class="form-label">
              Статус
            </label>

            <select
                v-model="editingRequest.status"
                class="form-select"
            >
              <option>Нова</option>
              <option>Запланована</option>
              <option>Виконана</option>
            </select>
          </div>

          <div class="mb-4">
            <label class="form-label">
              Призначена бригада
            </label>

            <input
                v-model.trim="editingRequest.brigade"
                type="text"
                class="form-control"
                placeholder="Наприклад, Бригада №1"
            >
          </div>

          <div class="d-flex gap-2">
            <button
                type="submit"
                class="btn btn-success"
            >
              Зберегти зміни
            </button>

            <button
                type="button"
                class="btn btn-secondary"
                @click="cancelEdit"
            >
              Скасувати
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RequestsView',

  data() {
    return {
      editingRequest: null
    };
  },

  computed: {
    requests() {
      return this.$store.getters.allRequests;
    },

    error() {
      return this.$store.state.error;
    }
  },

  methods: {
    formatDate(value) {
      return new Date(value).toLocaleString('uk-UA');
    },

    editRequest(request) {
      this.editingRequest = { ...request };

      this.$nextTick(() => {
        if (this.$refs.editPanel) {
          this.$refs.editPanel.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    },

    saveEdit() {
      this.$store.dispatch(
          'updateRequest',
          { ...this.editingRequest }
      );

      this.editingRequest = null;
    },

    cancelEdit() {
      this.editingRequest = null;
    },

    removeRequest(request) {
      const confirmed = window.confirm(
          'Видалити заявку №' + request.id + '?'
      );

      if (confirmed) {
        this.$store.dispatch(
            'deleteRequest',
            request.id
        );

        if (
            this.editingRequest &&
            this.editingRequest.id === request.id
        ) {
          this.editingRequest = null;
        }
      }
    }
  }
};
</script>
