<template>
  <div :style="backgroundStyle">
    <!-- Navbar -->
    <div class="ui blue inverted segment navbar">
      <div class="ui container">
        <div class="ui large secondary inverted pointing menu navbar-menu">
          <router-link to="/words" class="item nav-item">
            <i class="list icon"></i>
            <span>Words</span>
          </router-link>

          <router-link to="/words/new" class="item nav-item">
            <i class="plus icon"></i>
            <span>New</span>
          </router-link>

          <router-link to="/quiz" class="item nav-item">
            <i class="question circle icon"></i>
            <span>Quiz</span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="ui container app-container">
      <div class="ui grid content-grid">
        <div class="row centered">
          <div class="sixteen wide tablet twelve wide computer column content-column">
            <router-view />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import bgImage from './assets/words.jpg';

export default {
  name: 'App',
  computed: {
    backgroundStyle() {
      return {
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh'
      }
    }
  }
}
</script>

<style>
.navbar {
  padding: 14px 0 !important;
  border-radius: 0 !important;
  margin-bottom: 25px !important;
}

.navbar-menu {
  gap: 14px;
  justify-content: center;
  border: none !important;
}

.nav-item {
  padding: 12px 18px !important;
  border-radius: 12px !important;
  transition: 0.25s ease !important;
  display: flex !important;
  gap: 8px;
  align-items: center;
}

.nav-item:hover {
  background: rgba(255,255,255,0.12) !important;
  transform: translateY(-2px);
}

.router-link-active {
  background: rgba(255,255,255,0.2) !important;
  border-radius: 12px !important;
}

.app-container {
  display: flex;
  justify-content: center;
  padding-bottom: 40px;
}

.content-column {
  background: #fff;
  padding: 28px !important;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.12);
}

@media (max-width: 600px) {
  .nav-item span {
    display: none;
  }
}
</style>
