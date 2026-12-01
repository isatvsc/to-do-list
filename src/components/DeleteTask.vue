<template>
  <div class="pa-4 text-center">
    <v-dialog max-width="800" 
    v-model="dialog"
    >
      <!-- <template v-slot:activator="{ props: activatorProps }">
        <v-btn
          v-bind="activatorProps"
          
        ></v-btn> -->
      <!-- </template> -->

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
              @click="isActive.value = true"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>
  </div>
</template>

<script setup>
    const dialog = defineModel()
</script>

<style scoped>
    .excluir {
        background-color: rgb(155, 75, 75) !important;
    }
</style>