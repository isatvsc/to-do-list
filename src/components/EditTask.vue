


<template>
  <div class="pa-4 text-center">
    <v-dialog max-width="800"
    v-model="dialog"
    >

      <template v-slot:default="{ isActive }">
        <v-card title="Editar Tarefa" class="pa-4">
          <template v-slot:text>
            <v-text-field clearable label="Título" variant="solo" v-model="titulo"></v-text-field>
            <v-text-field clearable label="Descrição" variant="solo" v-model="descricao"></v-text-field>
          </template>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn
              text="Cancelar"
              variant="text"
              @click="isActive.value = false"
            ></v-btn>

            <v-btn
              class="salvar"
              color="surface-variant"
              text="Salvar"
              variant="flat"
              @click="salvarEdit()"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>

<script setup>
  // IMPORTS
  import { ref } from 'vue'
  import { useAlertStore } from '@/stores/alert.ts';
  const alertStore = useAlertStore() 

  // DEFINIÇÕES
    const dialog = defineModel()  
    const emit = defineEmits(['salvar'])

    const props = defineProps({
    item: Object
  })

  const titulo = ref(props.item.title)
  const descricao = ref(props.item.subtitle)


  //FUNÇÕES

  const salvarEdit = () => {
    emit('salvar', { title: titulo.value, subtitle: descricao.value }, dialog.value = false)
    alertStore.notifyAlertEdited()
  }
</script>

<style scoped>
    .salvar {
        background-color: rgb(94, 139, 94) !important;
    }
</style>