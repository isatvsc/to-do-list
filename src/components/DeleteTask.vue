<template>
  <div class="pa-4 text-center">
    <v-dialog max-width="800" 
    v-model="dialog"
    >

      <template v-slot:default="{ isActive }">
        <v-card title="Excluir Tarefa" class="pa-4">
          <template v-slot:text>
            Deseja mesmo Excluir esta tarefa? Esta ação não pode ser desfeita.
          </template>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn
              text="Cancelar"
              variant="text"
              @click="isActive.value = false"
            ></v-btn>

            <v-btn
              class="excluir"
              color="surface-variant"
              text="Excluir"
              variant="flat"
              @click="confirmar"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>

<script setup>

    // DEFINIÇÕES
    const dialog = defineModel()
    const emit = defineEmits(['excluir'])

    //FUNÇÕES

    const confirmar = () => {
     emit('excluir')
      dialog.value = false
    }
</script>

<style scoped>
    .excluir {
        background-color: rgb(155, 75, 75) !important;
    }
</style>