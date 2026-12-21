<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
    isOpen: {
        type: Boolean,
        required: true
    },
    items: {
        type: Array,
        default: () => []
    }
})

const emit = defineEmits(['close', 'success'])
const router = useRouter()

const delivery = ref({
    address: 'г. Пермь, ул. Луначарского, 24с3',
    entrance: '',
    floor: '',
    apartment: '',
    comment: '',
    paymentMethod: 'card'
})

const totalPrice = computed(() => {
    return props.items.reduce((sum, item) => sum + item.price * item.count, 0)
})

const closeModal = () => {
    emit('close')
}

const submitOrder = () => {
    if (!delivery.value.address.trim()) {
        alert('Укажите адрес доставки')
        return
    }
    console.log('Заказ оформлен:', {
        items: props.items,
        delivery: delivery.value,
        total: totalPrice.value
    })
    emit('success')
    closeModal()
    router.push('/success')
}
</script>

<template>
    <Teleport to="body">
        <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
            <div class="modal-window">
                <section class="aleft">
                    <button type="button" class="light-button" @click="closeModal">
                        <p>←</p>
                        <p>Закрыть</p>
                        <p></p>
                    </button>
                    <h3 class="dark-text">Детали заказа</h3>
                </section>

                <section class="aleft">
                    <h4 class="dark-text">Адрес доставки</h4>

                    <iframe src="https://yandex.ru/map-widget/v1/" width="100%" height="220" frameborder="0"
                        allowfullscreen="true" title="Карта доставки"></iframe>

                    <form @submit.prevent="submitOrder" class="v aleft">
                        <label for="address" class="dark-text">Адрес</label>
                        <input id="address" v-model="delivery.address" type="text" required />

                        <label for="entrance" class="dark-text">Подъезд</label>
                        <input id="entrance" v-model="delivery.entrance" type="text" />

                        <label for="floor" class="dark-text">Этаж</label>
                        <input id="floor" v-model="delivery.floor" type="text" />

                        <label for="apartment" class="dark-text">Квартира / офис</label>
                        <input id="apartment" v-model="delivery.apartment" type="text" />

                        <label for="comment" class="dark-text">Комментарий курьеру</label>
                        <input id="comment" v-model="delivery.comment" type="text"
                            placeholder="Код домофона, ориентир..." />

                        <h4 class="dark-text">Состав заказа</h4>
                        <div v-for="item in items" :key="item.id">
                            <p class="dark-text">{{ item.title }} × {{ item.count }}</p>
                            <p class="bold dark-text">{{ item.price * item.count }} ₽</p>
                        </div>

                        <h4 class="dark-text">Способ оплаты</h4>
                        <select v-model="delivery.paymentMethod">
                            <option value="card">Картой при получении</option>
                            <option value="sbp">СБП (онлайн)</option>
                            <option value="cash">Наличными курьеру</option>
                        </select>

                        <section v-if="delivery.paymentMethod == 'sbp'">
                            <h1>СБП</h1>
                            <img src="/img/qr.png" />
                        </section>

                        <button type="submit">
                            <p>Оформить заказ</p>
                            <p>{{ totalPrice }} Руб</p>
                        </button>
                    </form>
                </section>
            </div>
        </div>
    </Teleport>
</template>

<style scoped>
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: flex-end;
    z-index: 1000;
}

.modal-window {
    background: var(--bg2, #fff);
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 20px;
    box-sizing: border-box;
    border-radius: 20px 20px 0 0;
}
</style>
