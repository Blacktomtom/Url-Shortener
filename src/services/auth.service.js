import { api } from "../api/api";

class AuthService {
  #routes = {
    signin: "/user/signin",
    signup: "/user/signup",
    getUser: "/user/me",
  };

  async signin(body) {
    try {
      const { data } = await api.post(this.#routes.signin, body);
      localStorage.setItem("access_token", data.data.token);
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }

  async signup(body) {
    try {
      const { data } = await api.post(this.#routes.signup, body);
      localStorage.setItem("access_token", data.data.token);
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }

  async getUser() {
    try {
      const { data } = await api.get(this.#routes.getUser);
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }
}

export const authService = new AuthService();
