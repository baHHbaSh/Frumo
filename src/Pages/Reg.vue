<script setup>
import { ref } from 'vue'

const form = ref({
    email: '',
    fio: '',
    phone: '',
    password: '',
    agree: false
})

const handleSubmit = () => {
    this.$router.push("/login");
}
</script>

<template>
    <main>
        <section>
            <h1 class="logo">frumo</h1>
            <p class="dark-text">Создать аккаунт</p>
        </section>

        <section>
            <form @submit.prevent="$router.push('/login')">
                <label for="email" class="dark-text aleft">Почта</label>
                <input id="email" v-model="form.email" type="email" required />

                <label for="fio" class="dark-text aleft">Имя и фамилия</label>
                <input id="fio" v-model="form.fio" type="text" required />

                <label for="phone" class="dark-text aleft">Номер телефона</label>
                <input id="phone" v-model="form.phone" type="tel" required />

                <label for="password" class="dark-text aleft">Пароль</label>
                <input id="password" v-model="form.password" type="password" required />

                <div class="checkbox-row">
                    <input id="off" v-model="form.agree" type="checkbox" required />
                    <label for="off" class="dark-text">Я согласен с условиями оферты</label>
                </div>

                <button type="submit">
                    <span></span>
                    <p>Зарегистрироваться</p>
                    <span></span>
                </button>
            </form>

            <p class="dark-text">
                Уже есть аккаунт? <router-link to="/login" class="bold green-text">Войти</router-link>
            </p>
        </section>
    </main>
</template>

<style scoped>
.checkbox-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 12px;
}

.checkbox-row input[type="checkbox"] {
    width: auto;
    margin: 0;
}
</style>
