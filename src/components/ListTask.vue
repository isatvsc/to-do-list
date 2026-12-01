<template>
   <div>
        <v-text-field 
        clearable label="Adicionar Tarefa" 
        variant="solo"
        @keyup.enter="addTask"
        v-model="task.title"
        ></v-text-field>

            <v-list
            v-model:selected="settingsSelection"
            lines="three"
            select-strategy="leaf"
            >
            
            <v-list-subheader>Geral</v-list-subheader>
            <v-list-item
                v-for="item in settingsItems"
                :key="item.value"
                :subtitle="item.subtitle"
                :title="item.title"
                :value="item.value"
            >

            <template v-slot:append>
                
                <TaskMenu></TaskMenu>
            
            </template>


                <template v-slot:prepend="{ isSelected, select }">
                <v-list-item-action start>
                    <v-checkbox-btn :model-value="isSelected" @update:model-value="select"></v-checkbox-btn>
                </v-list-item-action>
                </template>
            </v-list-item>
            </v-list>
    </div>
</template>

<script setup>
  import { ref } from 'vue'
import TaskMenu from './TaskMenu.vue'


  const settingsItems = ref ([
    {title: 'Estudar Vue', subtitle: 'Estudar Vue com Vuetify' },
    {title: 'Ler livros', subtitle: 'Ler livros de programação' },
    {title: 'Fazer exercícios', subtitle: 'Fazer exercícios de programação' },
  ])

  const settingsSelection = ref([])

  const task = ref([{
    title:'',
    subtitle:'',
  }])

  const addTask = () => {
    settingsItems.value.push(task.value)
    task.value = {
        title:'',
        subtitle:'',
    
  }}
</script>
     



