import { defineStore } from 'pinia'

export const useAlertStore = defineStore('alert', {
  state: () => ({
    showAlert: false,
    type: "",
    text: ""
  }),

  actions: {
    notifyAlert(){
        this.showAlert = true
        setTimeout(() =>{
            this.showAlert = false
        }, 4000)
    },
    notifyAlertCreated(){
      this.type = "Success"
      this.text = "Tarefa criada com sucesso!"
      this.notifyAlert()
    },
    notifyAlertErrorCreated(){
      this.type = "Error"
      this.text = "Não foi possível criar a tarefa"
      this.notifyAlert()
    },
    notifyAlertEdited(){
      this.type = "Success"
      this.text = "Tarefa Editada com sucesso!"
      this.notifyAlert()
    }

  }
})
