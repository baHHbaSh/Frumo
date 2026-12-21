<script setup>
import OrderPP from '@/Components/OrderPP.vue'
import { ref, computed } from 'vue'

const products = ref([
    {
        id: 1,
        title: 'Овсяноблин с ягодами',
        weight: '310 ккал, 21 грамм белка',
        price: 350,
        image: '/img/d1.png',
        count: 0
    },
    {
        id: 2,
        title: 'Омлет с овощами',
        weight: '280 ккал, 24 грамм белка',
        price: 450,
        image: '/img/d2.png',
        count: 0
    },
    {
        id: 3,
        title: 'Смузи-боул',
        weight: '330 ккал, 12 грамм белка',
        price: 650,
        image: '/img/d3.png',
        count: 0
    }
])

const addToCart = (item) => {
    item.count++
}

const removeFromCart = (item) => {
    if (item.count > 0) {
        item.count--
    }
}

const totalPrice = computed(() => {
    let Price = 0;
    products.value.forEach(e => {Price += e.price * e.count});
    return Price;
})

const isOrderOpen = ref(false);

const cartItems = computed(() => {
    return products.value.filter(item => item.count > 0)
})

const goToOrder = () => {
    if (totalPrice.value === 0) {
        return
    }
    isOrderOpen.value = true
}
</script>

<template>
    <main>
        <section>
            <h3 class="dark-text">Сегодня рекомендуем</h3>
            <p class="dark-text">свежие завтраки с доставкой</p>
        </section>

        <section>
            <article v-for="item in products" :key="item.id" class="aleft">
                <img :src="item.image" :alt="item.title" />

                <h4 class="dark-text">{{ item.title }}</h4>
                <p class="dark-text">{{ item.weight }}</p>

                <div class="h sb">
                    <p class="bold dark-text">{{ item.price }} ₽</p>
                    <div class="h green-bg round-section">
                        <button class="light-button" @click="removeFromCart(item)">
                            <p>-</p>
                        </button>
                        <span class="bold dark-text">{{ item.count }}</span>
                        <button class="light-button" @click="addToCart(item)">
                            <p>+</p>
                        </button>
                    </div>
                </div>
            </article>
        </section>

        <section>
            <button class="down-button" @click="goToOrder">
                <p>Перейти к оформлению</p>
                <p>{{ totalPrice }} Руб</p>
            </button>
            <div class="down"></div>
        </section>
    </main>
    <OrderPP
            :is-open="isOrderOpen"
            :items="cartItems"
            @close="isOrderOpen = false"
        />
</template>

<style lang="css" scoped>
.round-section{
    border-radius: 200px;
    display: flex;
    justify-content: space-between;
}
.round-section *{
    height: fit-content;
    margin: 0 10px;
}
.down-button{
    position: fixed;
    z-index: 20;
    bottom: 10px;
    width: 90%;
    max-width: 1050px;
}
.down{
    height: 50px;
}
</style>