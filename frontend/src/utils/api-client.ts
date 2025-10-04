import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

class ApiClient {
  private instance = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: false
  });

  setToken(token: string | null) {
    if (token) {
      this.instance.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete this.instance.defaults.headers.common.Authorization;
    }
  }

  get = this.instance.get.bind(this.instance);
  post = this.instance.post.bind(this.instance);
  put = this.instance.put.bind(this.instance);
  patch = this.instance.patch.bind(this.instance);
  delete = this.instance.delete.bind(this.instance);
}

export const api = new ApiClient();
