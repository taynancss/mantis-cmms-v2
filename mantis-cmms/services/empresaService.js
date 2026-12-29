import { supabase } from './supabaseClient.js';

const SELECT_FIELDS =
  'id, nome, cnpj, plano, ativo, created_at';

export const empresaService = {

  async getById(id) {
    const { data, error } = await supabase
      .from('empresas')
      .select(SELECT_FIELDS)
      .eq('id', id)
      .single();

    if (error) {
      if (error.code !== 'PGRST116') {
        console.error('[empresaService.getById]', error);
      }
      return null;
    }

    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from('empresas')
      .select(SELECT_FIELDS)
      .eq('ativo', true)
      .order('nome', { ascending: true });

    if (error) {
      console.error('[empresaService.getAll]', error);
      return [];
    }

    return data ?? [];
  },
};