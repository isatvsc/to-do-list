<template>
    <div class="notification animate__animated animate__pulse">
    <v-alert
        :text= "alertStore.text"
        :type="alertStore.type"
        color="#43A047"
        closable
    ></v-alert>
    </div>
</template>

<script setup>
import 'animate.css';
import { useAlertStore } from '@/stores/alert.ts';
const alertStore = useAlertStore() 
</script>

<style scoped>
    .notification{
        position: fixed;
        z-index: 1;
        width: 350px;
        bottom: 60px;
        margin-left: 10px;
    }
</style>