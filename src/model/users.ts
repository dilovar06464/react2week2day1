import { BASE_URL } from "../config/config"; // Проверьте правильность пути до config
import axios from "axios";
import { create } from "zustand";

interface IUsersStore {
  users: any[];
  fetchUsers: () => Promise<void>;
  isLoading: boolean;
  error: any | null;
  deleteUser: (id: number) => Promise<void>;
  postUsers: (user: FormData) => Promise<void>; // Уточнили тип для FormData
}

export const useUsersStore = create<IUsersStore>((set, get) => ({
  users: [],
  isLoading: false,
  error: null,
  
  fetchUsers: async () => {
    set({ isLoading: true });
    try {
      const { data } = await axios.get(BASE_URL);
      set({ users: data?.data || [], isLoading: false, error: null });
    } catch (error) {
      set({ isLoading: false, error: error });
      console.error(error);
    }
  },

  deleteUser: async (id) => {
    try {
      await axios.delete(`${BASE_URL}?id=${id}`);
      get().fetchUsers(); // Перезапрашиваем актуальный список
    } catch (error) {
      console.error(error);
    }
  },

  postUsers: async (user) => {
    try {
      // Для FormData axios автоматически выставит 'Content-Type: multipart/form-data'
      await axios.post(BASE_URL, user);
      get().fetchUsers(); // Перезапрашиваем список, чтобы новый юзер появился на экране
    } catch (error) {
      console.error(error);
      throw error; // Пробрасываем ошибку, чтобы блок catch в форме её поймал
    }
  },
}));