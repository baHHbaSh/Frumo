<template>
    <main>
        <section>
            <h1 class="logo">frumo</h1>
        </section>
        <section>
            <h3>Добро пожаловать!</h3>
            <p>Войдите или зарегистрируйтесь,
чтобы начать заказывать</p>
        </section>
        <section>
            <form class="v aleft">
                <label to="password">Email</label>
                <input id="email"/>
                <label to="password-current">Пароль</label>
                <input id="password-current" type="password"/>
                <button>
                    <p></p>
                    <p>Войти</p>
                    <p>→</p>
                </button>
                <a>Забыли пароль</a>
            </form>
        </section>
        <section>
            <button class="light-button" @click="$router.push('/reg')">
                <p></p>
                <p>Регистрация</p>
                <p>→</p>
            </button>
        </section>
    </main>
</template>