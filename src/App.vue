<template>
  <div>
    <nav class="navbar navbar-dark bg-dark app-navbar">
      <div class="container">
        <router-link class="navbar-brand" to="/">
          Система ЖКП
        </router-link>

        <div class="nav-menu d-flex flex-wrap gap-2 ms-auto">
          <router-link class="menu-link" to="/">
            Головна
          </router-link>

          <router-link class="menu-link" to="/requests">
            Заявки
          </router-link>

          <router-link class="menu-link" to="/requests/new">
            Нова заявка
          </router-link>

          <router-link class="menu-link" to="/work-plan">
            План робіт
          </router-link>
        </div>
      </div>
    </nav>

    <main class="container py-4">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',

  mounted() {
    this.$store.dispatch('loadRequests');
  }
};
</script>

<style>
body {
  margin: 0;
  background-color: #f5f6fa;
}

.app-navbar {
  padding: 15px 0;
}

.app-navbar .menu-link,
.app-navbar .menu-link:visited {
  color: #e9ecef !important;
  text-decoration: none;
  padding: 9px 14px;
  border-radius: 6px;
  transition: background-color 0.2s, color 0.2s;
}

.app-navbar .menu-link:hover {
  background-color: #495057;
  color: #ffffff !important;
}

.app-navbar .menu-link.router-link-exact-active {
  background-color: #0d6efd;
  color: #ffffff !important;
  font-weight: 600;
}

.card {
  border: 1px solid #e9ecef;
  border-radius: 12px;
}

@media (max-width: 768px) {
  .app-navbar .container {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .app-navbar .nav-menu {
    margin-left: 0 !important;
  }
}
</style>
