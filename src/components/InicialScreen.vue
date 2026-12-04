<template>
  <div class="pa-6 ma-4">

    <v-highlight
      :query="query"
      :text="text"
      class="selection-target text-body-2 pa-4 overflow-x-auto"
      tag="pre"
      ignore-case
      match-all
      @mouseup="onMouseUp"
    ></v-highlight>
  </div>
</template>
<script setup>
  import { shallowRef } from 'vue'
  const query = shallowRef('')

  const text = `

      ## Olá!

      Se você chegou até aqui, é porque tem coisa para fazer. 
      Este espaço é para anotar tudo em um lugar só: 
      pequenas tarefas do dia, coisas que você não pode esquecer, estudos, o que vier. 
      Você adiciona, ajusta quando algo mudar e apaga quando não fizer mais sentido.

      O que dá para fazer:

      -Adicionar tarefas com título e descrição
      -Editar o texto de uma tarefa a qualquer momento
      -Excluir o que não precisa mais, com uma confirmação antes
      -Voltar depois e encontrar tudo do jeito que você deixou`

  function onMouseUp () {
    const selection = window.getSelection()
    if (!selection) return

    const selected = selection.toString().trim()

    if (selected) {
      query.value = selected
      return
    }

    selection.modify('move', 'backward', 'word')
    selection.modify('extend', 'forward', 'word')
    const word = selection.toString().replace(/\W/g, '')
    if (word) query.value = word
  }
</script>
<style scoped>
  :deep(.selection-target::selection),
  :deep(.selection-target *::selection) {
    background-color: rgba(255, 190, 0, 0.3);
  }
</style>