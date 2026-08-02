import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  searchAnalogs: (barcode: string) => ipcRenderer.invoke('search-analogs', barcode),
});
