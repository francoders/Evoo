import { createSlice } from '@reduxjs/toolkit';
import { API_URL } from '../../../utilities/constants';

const initialState = {
  listaTareas: [],
};

export const readTask = token => async (dispatch, getState) => {
  try {
    const url = `${API_URL}/colaborador/solicitudes/tarea/estados`;
    const params = {
      headers: {
        token: `${token}`,
        Authorization: `Bearer ${token}`,
      },
    };

    const response = await fetch(url, params);
    const result = await response.json();
    dispatch(setListaTareas(result));

    return result;
  } catch (error) {
    console.log('tareas', error);
    return null;
  }
};

export const accountSlices = createSlice({
  name: 'accountSlices',
  initialState,
  reducers: {
    setListaTareas: (state, action) => {
      state.listaTareas = action.payload;
    },
  },
});

export const { setListaTareas } = accountSlices.actions;
