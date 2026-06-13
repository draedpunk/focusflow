import { supabase } from '../lib/supabase';
import type { Task, TaskFormData } from '../types';

export async function fetchTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function createTask(formData: TaskFormData): Promise<Task> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('tasks')
    .insert({ ...formData, user_id: user.id })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateTask(id: string, formData: Partial<TaskFormData>): Promise<Task> {
  const { data, error } = await supabase
    .from('tasks')
    .update(formData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
