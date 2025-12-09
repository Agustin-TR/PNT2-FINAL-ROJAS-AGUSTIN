<template>
    
    <nav class="navbar navbar-expand-md navbar-dark bg-dark mb-1">
        <div class="container-fluid">
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/conversor">Conversor</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/respuestas">Respuestas</RouterLink>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>


<script>

export default {
    name: 'Atributos',
    data() {
    },
    methods: {
    },
    computed: {

    }
}
</script>


<style scoped></style>