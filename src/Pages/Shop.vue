<script setup>
import OrderPP from '@/Components/OrderPP.vue'
import { ref, computed, onMounted } from 'vue'

const products = ref([])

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
    products.value.forEach(e => { Price += e.price * e.count });
    return Price;
})

const isOrderOpen = ref(false);

const cartItems = computed(() => {
    return products.value.filter(item => item.count > 0);
})

const goToOrder = () => {
    if (totalPrice.value === 0) {
        return
    }
    isOrderOpen.value = true
}

const scrollToId = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

onMounted(() => {
    fetch("/food.json")
    .then(e => e.json())
    .then(d => d.forEach(feed => {
        feed.count = 0;
        products.value.push(feed)
    }));
});
</script>

<template>
    <main>
        <section>
            <h3 class="dark-text">Сегодня рекомендуем</h3>
            <p class="dark-text">свежие завтраки с доставкой</p>
        </section>

        <section>
            <div class="prew-list">
                <img class="prew" v-for="item in products" :key="item.id" :src="item.image" @click="scrollToId(item.id)"/>
            </div>
            <article v-for="item in products" :key="item.id" :id="item.id" class="aleft">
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
    <OrderPP :is-open="isOrderOpen" :items="cartItems" @close="isOrderOpen = false" />
</template>

<style lang="css" scoped>
.round-section {
    border-radius: 28px;
    display: flex;
    justify-content: space-between;
    width: 30%;
}

.round-section * {
    height: fit-content;
}

.down-button {
    position: fixed;
    z-index: 20;
    bottom: 10px;
    width: 90%;
    max-width: 1050px;
}

.down {
    height: 50px;
}
.prew{
    height: 50px;
    width: auto;
    margin-right: 10px;
    border-radius: 20px;
}
.prew-list{
    display: flex;
    flex-direction: row;
}
</style>