<template>
  <div class="d-flex justify-center flex-wrap ga-6">
    <div>
      <div class="text-body-small opacity-70 mb-2">

        <v-btn
            color="grey-lighten-1"
            icon="mdi-dots-vertical"
            variant="text"     
           >
        </v-btn>
      </div>

        <v-menu activator="parent" context-menu>
          <v-list
            class="pa-1 pt-0 border rounded-lg"
            density="compact"
            min-width="240"
            prepend-gap="12"
          >
            <template v-for="(action, index) in taskStore.actionsMenu" :key="index">
              <v-divider v-if="action.divider" class="mt-1"></v-divider>

              <v-list-item
                v-else-if="action.title === 'Arrange'"
                :title="action.title"
                append-icon="mdi-menu-right"
                class="mt-1 px-3 rounded"
                min-height="32"
                link
                @click.stop
              >
                <template v-slot:prepend>
                  <v-icon :icon="action.icon" size="small"></v-icon>
                </template>

                <v-menu
                  :open-on-focus="false"
                  activator="parent"
                  open-on-hover
                  submenu
                >
                  <v-list
                    class="pa-1 pt-0 border rounded-lg"
                    density="compact"
                    min-width="240"
                    prepend-gap="12"
                  >
                    <v-list-item
                      v-for="item in arrange"
                      :key="item.title"
                      :title="item.title"
                      class="mt-1 px-3 rounded"
                      min-height="32"
                      link
                    >
                      <template v-slot:prepend>
                        <v-icon :icon="item.icon" size="small"></v-icon>
                      </template>

                      <template v-slot:append>
                        <v-hotkey :keys="item.keys" variant="text"></v-hotkey>
                      </template>
                    </v-list-item>
                  </v-list>
                </v-menu>
              </v-list-item>

              <v-list-item
                v-else
                @click=" if (action.title == 'Excluir'){dialogExcluir = true}; if (action.title == 'Editar'){dialogEditar = true};"
                :base-color="action.color"
                :title="action.title"
                class="mt-1 px-3 rounded"
                min-height="32"
                link
              >
                <template v-slot:prepend>
                  <v-icon :icon="action.icon" size="small"></v-icon>
                </template>

                <template v-slot:append>
                  <v-hotkey :keys="action.keys" variant="text"></v-hotkey>
                </template>
              </v-list-item>
            </template>
          </v-list>
        </v-menu>
  
    </div>


    <v-menu v-model="menu" :target="target">
      <v-list class="pa-1 pt-0 border rounded-lg" density="compact">
        <v-list-item
          v-for="item in items"
          :key="item"
          :title="item"
          class="mt-1 rounded"
          min-height="32"
          link
        ></v-list-item>
      </v-list>
    </v-menu>
  </div>
  <DeleteTask v-model="dialogExcluir" :item="item" @excluir="$emit('excluir')"></DeleteTask>
  <EditTask v-model="dialogEditar" :item="item" @salvar="$emit('salvar', $event)"></EditTask>
  
</template>

<script setup> 

  //  IMPORTS 
  import DeleteTask from '@/components/DeleteTask.vue'
  import EditTask from '@/components/EditTask.vue'
  import { ref, shallowRef } from 'vue'
  import {useTaskStore} from '@/stores/task.ts'
  const taskStore = useTaskStore()

  //  DEFINIÇÕES
  const props = defineProps({
    item: Object
  })
  defineEmits: (['salvar'] , ['excluir'])

  const dialogEditar = ref(false)
  const dialogExcluir = ref(false)
  const menu = shallowRef(false)
  const target = shallowRef([0, 0])
  const active = shallowRef(null)


  const items = ['Open', 'Copy link', 'Download']

  // FUNÇÕES

  async function onContextMenu (e, index) {
    if (menu.value) {
      menu.value = false
      if (active.value === index) return
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    target.value = [e.clientX, e.clientY]
    active.value = index
    menu.value = true
  }
</script>