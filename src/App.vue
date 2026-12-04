  <template>
    <v-app id="inspire">
      <v-navigation-drawer v-model="drawer">
        <v-list>
            <v-img
            src="@/assets/girassóis.jpeg"
            gradient="to bottom, rgba(0,0,0,.4), rgba(0,0,0,.4)"
            height="80"
            cover
            >
              <v-list-item
              prepend-avatar="@/assets/foto-do-perfil.png"
              subtitle="isabelly.teixeira@gmail.com"
              title="Isabelly Teixeira"
            >
            </v-list-item>
            </v-img>
          </v-list>

          <v-divider></v-divider>

          <v-list
            :lines="false"
            density="compact"
            nav
          >

          <router-link
          v-for="(item, i) in items"
          :key="i"
          :to=item.to
          >
            <v-list-item  
              :value="item"
              color="primary"
            >
              <template v-slot:prepend>
                <v-icon :icon="item.icon"></v-icon>
              </template>

              <v-list-item-title>{{ item.text }}</v-list-item-title>
            </v-list-item>
          </router-link>
            
          </v-list>
      </v-navigation-drawer>

      <v-app-bar
      >
        <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

        <v-app-bar-title >
          Lista de Tarefas
        </v-app-bar-title>
      </v-app-bar>

      <v-main>
      <router-view />
      </v-main>
    </v-app>
  </template>

  <script setup>
    import {ref} from 'vue'
    
    const drawer = ref(false)

    const items = [
      { text: 'Início', icon: 'mdi-home', to: '/'},
      { text: 'Tarefas', icon: 'mdi-list-status', to: '/home' },
      { text: 'Sobre', icon: 'mdi-code-braces', to: '/about' },
    ]
  </script>

  <style scoped>
    .v-list-item {
      cursor: pointer;
      text-decoration: none;
    }

  </style>

