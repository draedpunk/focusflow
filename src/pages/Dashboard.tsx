import { useState, useEffect, useCallback } from 'react';
import {
  Plus, ListTodo, CheckCircle2, Clock, AlertCircle,
  Edit2, Trash2, Search, Filter
} from 'lucide-react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../services/taskService';
import type { Task, TaskFormData, TaskStatus, TaskPriority, TaskStats } from '../types';
import { formatMinutes, formatRelativeDate } from '../utils/formatters';
import { cn } from '../utils/cn';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { StatsCard } from '../components/StatsCard';
import { Modal } from '../components/Modal';
import { Input, Select, Textarea } from '../components/Input';

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pendente' },
  { value: 'in_progress', label: 'Em andamento' },
  { value: 'completed', label: 'Concluído' },
];

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Baixa' },
  { value: 'medium', label: 'Média' },
  { value: 'high', label: 'Alta' },
];

const statusConfig: Record<TaskStatus, { label: string; color: string; bg: string }> = {
  pending: { label: 'Pendente', color: 'text-brand-yellow', bg: 'bg-brand-yellow/10' },
  in_progress: { label: 'Em andamento', color: 'text-brand-purple', bg: 'bg-brand-purple/10' },
  completed: { label: 'Concluído', color: 'text-brand-green', bg: 'bg-brand-green/10' },
};

const priorityConfig: Record<TaskPriority, { label: string; color: string; bg: string }> = {
  low: { label: 'Baixa', color: 'text-gray-400', bg: 'bg-surface-500' },
  medium: { label: 'Média', color: 'text-brand-yellow', bg: 'bg-brand-yellow/10' },
  high: { label: 'Alta', color: 'text-red-400', bg: 'bg-red-500/10' },
};

const emptyForm: TaskFormData = {
  title: '',
  description: '',
  category: '',
  status: 'pending',
  priority: 'medium',
  estimated_time: 30,
};

export function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [formData, setFormData] = useState<TaskFormData>(emptyForm);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
    } catch {
      setError('Erro ao carregar tarefas.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const stats: TaskStats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    inProgress: tasks.filter((t) => t.status === 'in_progress').length,
    totalTime: tasks.reduce((sum, t) => sum + t.estimated_time, 0),
  };

  const filteredTasks = tasks.filter((task) => {
    if (filterStatus !== 'all' && task.status !== filterStatus) return false;
    if (filterPriority !== 'all' && task.priority !== filterPriority) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q) ||
        task.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const openCreateModal = () => {
    setEditingTask(null);
    setFormData(emptyForm);
    setError('');
    setModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      category: task.category,
      status: task.status,
      priority: task.priority,
      estimated_time: task.estimated_time,
    });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (editingTask) {
        await updateTask(editingTask.id, formData);
      } else {
        await createTask(formData);
      }
      setModalOpen(false);
      loadTasks();
    } catch {
      setError('Erro ao salvar tarefa. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Deseja realmente excluir esta tarefa?')) return;
    try {
      await deleteTask(id);
      loadTasks();
    } catch {
      setError('Erro ao excluir tarefa.');
    }
  };

  const handleStatusChange = async (task: Task, newStatus: TaskStatus) => {
    try {
      await updateTask(task.id, { status: newStatus });
      loadTasks();
    } catch {
      // silent fail for quick status change
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Gerencie suas tarefas e tempo</p>
        </div>
        <Button onClick={openCreateModal}>
          <Plus size={18} />
          Nova Tarefa
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Total de Tarefas"
          value={stats.total}
          icon={<ListTodo size={20} />}
          color="purple"
        />
        <StatsCard
          label="Concluídas"
          value={stats.completed}
          icon={<CheckCircle2 size={20} />}
          color="green"
          trend={stats.total > 0 ? `${Math.round((stats.completed / stats.total) * 100)}% do total` : undefined}
        />
        <StatsCard
          label="Pendentes"
          value={stats.pending}
          icon={<AlertCircle size={20} />}
          color="yellow"
        />
        <StatsCard
          label="Tempo Estimado"
          value={formatMinutes(stats.totalTime)}
          icon={<Clock size={20} />}
          color="purple"
        />
      </div>

      <Card>
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Buscar tarefas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-600 border border-surface-400 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-purple/50 focus:border-brand-purple transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-surface-600 border border-surface-400 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-purple/50 appearance-none cursor-pointer"
            >
              <option value="all">Todos os Status</option>
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="bg-surface-600 border border-surface-400 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-purple/50 appearance-none cursor-pointer"
            >
              <option value="all">Todas as Prioridades</option>
              {PRIORITY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-6 h-6 border-2 border-brand-purple border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <ListTodo size={40} className="mx-auto text-gray-600 mb-3" />
            <p className="text-gray-400">Nenhuma tarefa encontrada</p>
            <p className="text-gray-500 text-sm mt-1">Crie sua primeira tarefa para começar</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="bg-surface-600/50 border border-surface-400/30 rounded-xl p-4 hover:border-surface-300/50 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className={cn(
                        'font-semibold text-white truncate',
                        task.status === 'completed' && 'line-through text-gray-400'
                      )}>
                        {task.title}
                      </h3>
                      <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', statusConfig[task.status].bg, statusConfig[task.status].color)}>
                        {statusConfig[task.status].label}
                      </span>
                      <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', priorityConfig[task.priority].bg, priorityConfig[task.priority].color)}>
                        {priorityConfig[task.priority].label}
                      </span>
                    </div>
                    {task.description && (
                      <p className="text-sm text-gray-400 line-clamp-2 mb-2">{task.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      {task.category && (
                        <span className="bg-surface-500/50 px-2 py-0.5 rounded">{task.category}</span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {formatMinutes(task.estimated_time)}
                      </span>
                      <span>{formatRelativeDate(task.created_at)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {task.status !== 'completed' && (
                      <button
                        onClick={() => handleStatusChange(task, task.status === 'pending' ? 'in_progress' : 'completed')}
                        className="p-1.5 rounded-lg hover:bg-brand-green/10 text-gray-400 hover:text-brand-green transition-colors"
                        title={task.status === 'pending' ? 'Iniciar' : 'Concluir'}
                      >
                        <CheckCircle2 size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => openEditModal(task)}
                      className="p-1.5 rounded-lg hover:bg-brand-purple/10 text-gray-400 hover:text-brand-purple transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingTask ? 'Editar Tarefa' : 'Nova Tarefa'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <Input
            label="Título"
            placeholder="Nome da tarefa"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />

          <Textarea
            label="Descrição"
            placeholder="Descreva a tarefa (opcional)"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Categoria"
              placeholder="Ex: Trabalho"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
            <Input
              label="Tempo Estimado (min)"
              type="number"
              min={1}
              placeholder="30"
              value={formData.estimated_time || ''}
              onChange={(e) => setFormData({ ...formData, estimated_time: parseInt(e.target.value) || 0 })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Status"
              options={STATUS_OPTIONS}
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as TaskStatus })}
            />
            <Select
              label="Prioridade"
              options={PRIORITY_OPTIONS}
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as TaskPriority })}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)} className="flex-1">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1" disabled={submitting}>
              {submitting ? 'Salvando...' : editingTask ? 'Salvar' : 'Criar Tarefa'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
