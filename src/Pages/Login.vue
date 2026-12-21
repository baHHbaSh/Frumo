<script setup>
import { ref } from 'vue'

const form = ref({
    email: '',
    password: ''
})

const handleLogin = () => {
    this.$router.push("/shop");
}
</script>

<template>
    <main>
        <section class="aleft">
            <h1 class="logo">frumo</h1>
        </section>

        <section class="aleft">
            <h3 class="dark-text">Добро пожаловать!</h3>
            <p class="dark-text">Войдите или зарегистрируйтесь, чтобы начать заказывать</p>
        </section>

        <section>
            <form @submit.prevent="handleLogin" class="v aleft">
                <label for="email" class="dark-text">Email</label>
                <input id="email" v-model="form.email" type="email" required />

                <label for="password-current" class="dark-text">Пароль</label>
                <input id="password-current" v-model="form.password" type="password" required />

                <button type="submit">
                    <p></p>
                    <p>Войти</p>
                    <p>→</p>
                </button>

                <router-link to="/forgot-password" class="dark-text">Забыли пароль?</router-link>
            </form>
        </section>

        <section>
            <button type="button" class="light-button" @click="$router.push('/reg')">
                <p></p>
                <p>Регистрация</p>
                <p>→</p>
            </button>
        </section>
    </main>
</template>
