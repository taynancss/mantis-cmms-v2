import { supabase } from './supabaseClient.js';

export const authService = {

  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    return { data, error };
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  async getSession() {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  async getUser() {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  async resetPassword(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: window.location.origin + window.location.pathname
      }
    );

    return { error };
  },

  async updatePassword(password) {
    const { error } = await supabase.auth.updateUser({ password });
    return { error };
  },

  onAuthStateChange(callback) {
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange(
        (event, session) => callback({ event, session })
      );

    return () => subscription.unsubscribe();
  }
};