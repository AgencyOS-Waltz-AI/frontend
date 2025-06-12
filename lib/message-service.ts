import { handleApiError } from "@/utils/utils";
import apiClient from "./axiosInstance";
// import api from "./matomo-axios";

export const updatePageContext = async (
    pageId: string,
    originalPrompt: string,
    sectionPrompts: string[],
    pageContent: string
  ) => {
    try {
      const response = await apiClient.post('/landing-page/pages/update-context', {
        page_id: pageId,
        original_prompt: originalPrompt,
        section_prompts: sectionPrompts,
        page_content: pageContent,
      });
  
      return response?.data?.["Updated context"];
    } catch (error) {
      handleApiError(error, 'Update Page Context');
    }
  };
  
  export const getPageMessages = async (landingPageId: string) => {
    try {
      const response = await apiClient.get(`/landing-page/page-messages/${landingPageId}`);
      return response.data; 
      
    } catch (error) {
      handleApiError(error, 'Failed to fetch page messages.');

    }
  };
  
  export const savePageMessage = async (
    landingPageId: string,
    sender: string,
    message: string,
    editMode: boolean,
    choices?: { id: number; text: string }[],
    variants?: { id: number; description: string; html: string }[]
  ) => {
    try {
      const payload = {
        landingPageId,
        sender,
        message,
        editMode,
        choices: choices ?? [],
        variants: variants ?? []
      };
      const response = await apiClient.post('/landing-page/page-messages', payload);
      return response.data;
    } catch (error) {
      handleApiError(error, 'Failed to save page message');

    }
  };
  

  export const savePageMessageToThread = async (
    pageId: string,
    threadId: string | null,
    sender: string,
    message: string,
    editMode: boolean,
    choices?: Array<{ id: number; text: string }> | null,
    variants?: Array<{ id: number; description: string; html: string }> | null
  ) => {
    try {
      const payload = {
        pageId,
        threadId,
        sender,
        message,
        editMode,
        choices: choices ?? [],
        variants: variants ?? []
      };
      
      const response = await apiClient.post('/landing-page/page-messages/thread', payload);
      return response.data;
    } catch (error) {
      handleApiError(error, 'Failed to save message to thread');
    }
  };
  
  export const getChatThreads = async (pageId: string, editMode: boolean) => {
    try {
      const response = await apiClient.get(`/landing-page/threads/${pageId}?editMode=${editMode}`);
      return response.data;
    } catch (error) {
      handleApiError(error, 'Failed to fetch chat threads');
    }
  };
  
  export const createNewChatThread = async (pageId: string, editMode: boolean) => {
    try {
      const payload = {
        pageId,
        editMode
      };
      
      const response = await apiClient.post('/landing-page/threads/create', payload);
      return response.data;
    } catch (error) {
      handleApiError(error, 'Failed to create new chat thread');
    }
  };