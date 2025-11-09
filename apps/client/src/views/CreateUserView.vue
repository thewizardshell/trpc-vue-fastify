<template>
  <div class="create-user-view">
    <h1>Create User</h1>
    <form @submit.prevent="createUser">
      <div>
        <label for="name">Name:</label>
        <input type="text" id="name" v-model="name" required />
      </div>
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required />
      </div>
      <div>
        <label for="password">Password</label>
        <input type="password" id="password" v-model="password" required />
      </div>
      <button type="submit">Crear usuario</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { trpc } from '@/trpc'
import { ref } from 'vue'

const user = ref<{ username: string; email: string; password: string } | null>(null)
const name = ref('')
const email = ref('')
const password = ref('')
const createUser = async () => {
  try {
    const newUser = await trpc.register.create.mutate({
      username: name.value,
      email: email.value,
      password: password.value,
    })
    user.value = newUser
    alert(`User created with ID: ${newUser.email}`)
  } catch (error) {
    console.error('Error creating user:', error)
    alert('Failed to create user.')
  }
}
</script>
