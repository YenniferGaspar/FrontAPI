import axios from "axios";
import type { YenniAI } from "../interface/YenniAi";

const API_URL = "https://improved-chainsaw-699qgjr9vwj73x457-8085.app.github.dev/api/chatgpt";

export const ChatGPTService = {
  async getAll(): Promise<YenniAI[]> {
    const { data } = await axios.get(API_URL);
    return data;
  },

  async getById(id: number): Promise<YenniAI> {
    const { data } = await axios.get(`${API_URL}/${id}`);
    return data;
  },

  async create(message: string): Promise<YenniAI> {
    const { data } = await axios.post(API_URL, { message });
    return data;
  },

  async update(id: number, message: string): Promise<YenniAI> {
    const { data } = await axios.put(`${API_URL}/${id}`, { message });
    return data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },

  async logicalDelete(id: number): Promise<void> {
    await axios.patch(`${API_URL}/${id}/logical-delete`);
  },

  async restore(id: number): Promise<void> {
    await axios.patch(`${API_URL}/${id}/restore`);
  },

  async generateResponse(message: string): Promise<string> {
    const { data } = await axios.post(`${API_URL}/generate`, { message });
    return data.response;
  }
};
