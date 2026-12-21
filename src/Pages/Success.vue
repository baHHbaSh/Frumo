<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToShop = () => {
    router.push('/shop')
}
</script>

<template>
    <main>
        <section class="aleft">
            <h1 class="logo">frumo</h1>
        </section>

        <section class="aleft">
            <h3 class="dark-text">Заказ принят!</h3>
            <p class="dark-text">Уже готовим ваш завтрак и скоро передадим курьеру. Ожидаемое время доставки — 30–40 минут.</p>
        </section>

        <section>
            <button type="button" @click="goToShop">
                <p></p>
                <p>Вернуться в меню</p>
                <p>→</p>
            </button>
        </section>
    </main>
</template>
