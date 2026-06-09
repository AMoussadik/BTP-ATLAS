import { useState, useEffect } from 'react';
import type { CustomPage, CustomButton } from '../types';

const STORAGE_KEY = 'btp_atlas_custom_pages';

const generateId = () => `custom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export function useCustomPages() {
  const [pages, setPages] = useState<CustomPage[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setPages(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load custom pages from storage:', e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
      } catch (e) {
        console.error('Failed to save custom pages to storage:', e);
      }
    }
  }, [pages, isLoaded]);

  const createPage = (name: string, icon: string = 'Folder'): CustomPage => {
    const newPage: CustomPage = {
      id: generateId(),
      name,
      icon,
      path: name.toLowerCase().replace(/\s+/g, '-'),
      buttons: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setPages((prev) => [...prev, newPage]);
    return newPage;
  };

  const deletePage = (id: string) => {
    setPages((prev) => prev.filter((page) => page.id !== id));
  };

  const updatePage = (id: string, updates: Partial<CustomPage>) => {
    setPages((prev) =>
      prev.map((page) =>
        page.id === id
          ? { ...page, ...updates, updatedAt: new Date().toISOString() }
          : page
      )
    );
  };

  const addButton = (pageId: string, button: Omit<CustomButton, 'id' | 'pageId' | 'order'>): CustomButton => {
    const page = pages.find((p) => p.id === pageId);
    const newButton: CustomButton = {
      ...button,
      id: generateId(),
      pageId,
      order: page?.buttons.length ?? 0,
    };
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId
          ? { ...p, buttons: [...p.buttons, newButton], updatedAt: new Date().toISOString() }
          : p
      )
    );
    return newButton;
  };

  const removeButton = (pageId: string, buttonId: string) => {
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId
          ? {
              ...p,
              buttons: p.buttons.filter((b) => b.id !== buttonId),
              updatedAt: new Date().toISOString(),
            }
          : p
      )
    );
  };

  const reorderButtons = (pageId: string, buttons: CustomButton[]) => {
    setPages((prev) =>
      prev.map((p) =>
        p.id === pageId
          ? {
              ...p,
              buttons: buttons.map((b, index) => ({ ...b, order: index })),
              updatedAt: new Date().toISOString(),
            }
          : p
      )
    );
  };

  return {
    pages,
    isLoaded,
    createPage,
    deletePage,
    updatePage,
    addButton,
    removeButton,
    reorderButtons,
  };
}
