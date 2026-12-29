import { supabase } from './supabaseClient.js';

const SELECT_FIELDS =
  'id, auth_id, nome, email, cargo, setor, nivel, ativo, empresa_id, created_at';

export const usuarioService = {

  async getByAuthId(authId) {
    const { data, error } = await supabase
      .from('usuarios')
      .select(SELECT_FIELDS)
      .eq('auth_id', authId)
      .eq('ativo', true)
      .single();

    if (error) {
      if (error.code !== 'PGRST116') {
        console.error('[usuarioService.getByAuthId]', error);
      }
      return null;
    }

    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('usuarios')
      .select(SELECT_FIELDS)
      .eq('id', id)
      .single();

    if (error) {
      console.error('[usuarioService.getById]', error);
      return null;
    }

    return data;
  },

  async updateProfile(id, payload) {
    const {
      id: _id,
      auth_id: _aid,
      created_at: _cat,
      ...safe
    } = payload;

    const { data, error } = await supabase
      .from('usuarios')
      .update(safe)
      .eq('id', id)
      .select(SELECT_FIELDS)
      .single();

    if (error) {
      console.error('[usuarioService.updateProfile]', error);
    }

    return { data, error };
  },
};