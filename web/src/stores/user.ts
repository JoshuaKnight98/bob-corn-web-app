import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    isLoggedIn: false,
    idClient: 0,
    pic: ''
  }),
  actions: {
    login(name: string, idClient: number, pic: string) {
      this.name = name;
      this.isLoggedIn = true;
      this.idClient = idClient;
      this.pic = pic
    },
    logout() {
      this.name = 'Invitado';
      this.isLoggedIn = false;
      this.idClient = 0;
      this.pic = ''
    },
  }
});
