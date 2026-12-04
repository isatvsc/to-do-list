import { defineStore } from 'pinia'
import {useAlertStore} from '@/stores/alert.ts'



interface Task {
  id: number
  title: string
  subtitle: string
  done: boolean
}

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [] as Task[],
    taskCreating: {
      title: '',
      subtitle: '',
    },

    actionsMenu: [
    { title: 'Editar', icon: 'mdi-pencil', keys: 'cmd+shift+e' },
    { title: 'Excluir', icon: 'mdi-delete-outline', keys: 'Delete', color: 'error' },
  ]
  }),
   

  actions: {
    addTask() {
      const alertStore = useAlertStore()
      if (!this.taskCreating.title || !this.taskCreating.subtitle) return
      const nextId = Math.max(0, ...this.tasks.map((task) => task.id)) + 1
      this.tasks.push({
        id: nextId,
        title: this.taskCreating.title,
        subtitle: this.taskCreating.subtitle,
        done: false
      })

      this.saveLocalStorage()
      this.taskCreating = {
        title: '',
        subtitle: '',
      }
      
      alertStore.notifyAlertCreated() 
    },

    saveLocalStorage() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
    },

    getLocalStorage() {
      let items = localStorage.getItem('tasks')
      if (items) {
        this.tasks = JSON.parse(items)
      }
    },

    toogleDoneTask(id : number){
      const tarefa = this.tasks.find(t => t.id === id) 
      if (tarefa) {
        tarefa.done = !tarefa.done
      }
      this.saveLocalStorage()
    }



  }, // fim das actions
})
