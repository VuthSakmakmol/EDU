<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="toggleLeftDrawer" />
        <q-toolbar-title>Education App</q-toolbar-title>

        <!-- Auth Buttons in Gear Menu (Mobile & Desktop) -->
        <q-btn flat round dense icon="settings">
          <q-menu>
            <q-list style="min-width: 100px">
              <template v-if="!isLoggedIn">
                <q-item clickable @click="goTo('/login')">
                  <q-item-section>Login</q-item-section>
                </q-item>
                <q-item clickable @click="goTo('/register')">
                  <q-item-section>Register</q-item-section>
                </q-item>
              </template>
              <template v-else>
                <q-item clickable @click="logout">
                  <q-item-section>Logout</q-item-section>
                </q-item>
              </template>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Grade 6 - Math </q-item-label>
        <q-item clickable @click="goTo('/grade6/lessons')">
          <q-item-section avatar><q-icon name="menu_book" /></q-item-section>
          <q-item-section>All Lessons</q-item-section>
        </q-item>
        <q-item clickable @click="goTo('/grade6/math/mathlesson1')">
          <q-item-section avatar><q-icon name="calculate" /></q-item-section>
          <q-item-section>Lesson 1</q-item-section>
        </q-item>

        <q-item-label header> Resources </q-item-label>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'


const leftDrawerOpen = ref(false)
const router = useRouter()
const isLoggedIn = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function goTo(path) {
  router.push(path)
}

function logout() {
  localStorage.removeItem('token')
  isLoggedIn.value = false
  router.push('/login')
}

onMounted(() => {
  isLoggedIn.value = !!localStorage.getItem('token')
})
</script>
