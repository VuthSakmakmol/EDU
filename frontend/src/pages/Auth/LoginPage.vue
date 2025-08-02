<template>
  <q-page class="q-pa-md flex flex-center">
    <q-card style="width: 400px">
      <q-card-section>
        <div class="text-h6 text-primary">🔐 Login</div>
      </q-card-section>

      <q-card-section>
        <q-input v-model="username" label="Username" outlined dense />
        <q-input v-model="password" label="Password" type="password" outlined dense class="q-mt-sm" />
      </q-card-section>

      <q-card-actions align="right">
        <q-btn label="Login" color="primary" @click="submitLogin" :loading="loading" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import api from '../../api'


const username = ref('')
const password = ref('')
const loading = ref(false)
const $q = useQuasar()
const router = useRouter()

const submitLogin = async () => {
  try {
    const res = await api.post('/api/auth/login', {
      username: username.value,
      password: password.value
    })

    localStorage.setItem('token', res.data.token)
    localStorage.setItem('role', res.data.role)

    $q.notify({ type: 'positive', message: `Welcome ${res.data.role}` })

    router.push('/') // ✅ Redirect to IndexPage.vue

  } catch (err) {
    $q.notify({
      type: 'negative',
      message: err.response?.data?.message || 'Login failed'
    })
  } finally {
    loading.value = false
  }
}

</script>
