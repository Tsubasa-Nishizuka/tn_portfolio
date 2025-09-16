import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FileModalState {
  isOpen: boolean;
  isPreviewOpen: boolean;
  previewHtml: string;
  loading: boolean;
}

const initialState: FileModalState = {
  isOpen: false,
  isPreviewOpen: false,
  previewHtml: '',
  loading: false,
};

const fileModalSlice = createSlice({
  name: 'fileModal',
  initialState,
  reducers: {
    openFileModal: (state) => {
      state.isOpen = true;
    },
    closeFileModal: (state) => {
      state.isOpen = false;
    },
    openPreview: (state, action: PayloadAction<string>) => {
      state.isPreviewOpen = true;
      state.previewHtml = action.payload;
    },
    closePreview: (state) => {
      state.isPreviewOpen = false;
      state.previewHtml = '';
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { openFileModal, closeFileModal, openPreview, closePreview, setLoading } = fileModalSlice.actions;
export default fileModalSlice.reducer;
