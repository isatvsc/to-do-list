<template>
   <div class="ma-4">
    <div class="addTask">
      <v-text-field 
        clearable label="Adicionar Tarefa" 
        variant="solo"
        @keyup.enter="taskStore.addTask"
        v-model="taskStore.taskCreating.title"
        :rules="rules"
      ></v-text-field>
      <v-text-field
        clearable label="Adicionar Descrição" 
        variant="solo"
        @keyup.enter="taskStore.addTask"
        v-model="taskStore.taskCreating.subtitle"
        :rules="rules">
      </v-text-field>
    </div>

        <v-list
        v-model:selected="settingsSelection"
        lines="three"
        select-strategy="leaf"
        >
        
        <v-list-subheader>Tarefas</v-list-subheader>
        <v-list-item
            v-for="item in taskStore.tasks"
            :key="item.id"
            :subtitle="item.subtitle"
            :title="item.title"
            :value="item.id"
        >

        <template v-slot:append>
            
            <TaskMenu
            :item="item"
            @salvar="atualizarTask(item.id, $event)"
            @excluir="excluirTask(item.id)"
            ></TaskMenu>
          
        </template>


            <template v-slot:prepend="{  }">
            <v-list-item-action start>
                <v-checkbox-btn :model-value="item.done" @update:model-value="taskStore.toogleDoneTask(item.id)"></v-checkbox-btn>
            </v-list-item-action>
            </template>
        </v-list-item>
        </v-list>
      <Alert v-if="alertStore.showAlert"></Alert>
    </div>
    
</template>

<script setup>

  //  IMPORTS
  import { ref } from 'vue'
  import TaskMenu from './TaskMenu.vue'
  import {useTaskStore} from '@/stores/task.ts'
  import {onMounted} from 'vue'
  import Alert from './Alert.vue'
  import { useAlertStore } from '@/stores/alert.ts'

  const alertStore = useAlertStore()
  const taskStore = useTaskStore()

  //DEFINIÇÕES

  const rules = [
    value => {
      if(value || value == 0) return true

      return 'Preencha este campo.'
    }
  ]

  const props = defineProps({
    item: Object
  })
  const settingsSelection = ref([])

  // FUNÇÕES

  onMounted(() => {
    taskStore.getLocalStorage()
  })

  const atualizarTask = (id, dados) => {
    const tarefa = taskStore.tasks.find( t => t.id === id)

    if(tarefa !== null){
      tarefa.title = dados.title
      tarefa.subtitle = dados.subtitle
    }
    taskStore.saveLocalStorage()
  }

  const excluirTask = (id) => {
    taskStore.tasks = taskStore.tasks.filter(t => t.id !== id)
    taskStore.saveLocalStorage()
  }
</script>

<style scoped>
  .addTask{
    padding: 20px 0px;
  }
</style>
     



