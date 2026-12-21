<template>
    <div class="green-bg">
        <main>
            <section>
                <div class="rounded light-bg">
                    <h1 class="logo">frumo</h1>
                    <h3>Пальчики оближешь</h3>
                </div>
            </section>
            <section>
                <div class="rounded img-box olad-tex"></div>
                <p class="dark-text bold">Вкусняшки каждый день!</p>
            </section>
            <section>
                <button @click="$router.push('/login')">
                    <p></p>
                    <p>Начать</p>
                    <p>→</p>
                </button>
            </section>
        </main>
    </div>
</template>