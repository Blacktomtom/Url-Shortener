import { api } from "../api/api";

class LinkService {
  #routes = {
    urls: "/url",
    url: (id) => `/url/${id}`,
  };

  async getAll() {
    try {
      const { data } = await api.get(this.#routes.urls);
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }

  async shortenUrl(body) {
    try {
      const { data } = await api.post(this.#routes.urls, body);
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }

  async getUrl(id) {
    try {
      const { data } = await api.get(this.#routes.url(id));
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }

  async updateUrl(body, id) {
    try {
      const { data } = await api.patch(this.#routes.url(id), body);
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }

  async deleteUrl(id) {
    try {
      const { data } = await api.delete(this.#routes.url(id));
      return data;
    } catch (error) {
      throw new Error(error.response.data.message);
    }
  }
}

export const linkService = new LinkService();
