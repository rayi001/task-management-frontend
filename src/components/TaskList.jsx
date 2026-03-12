import React from 'react';
import { PencilIcon, TrashIcon, CheckCircleIcon, ClockIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const TaskList = ({ tasks, loading, onEdit, onDelete, onStatusChange }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'todo':
        return <DocumentTextIcon className="h-5 w-5 text-gray-400" />;
      case 'in_progress':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      default:
        return <DocumentTextIcon className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'todo':
        return 'bg-gray-100 text-gray-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by creating a new task.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul className="divide-y divide-gray-200">
        {tasks.map((task) => (
          <li key={task.id}>
            <div className="px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(task.status)}
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {task.title}
                    </p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    {task.description}
                  </p>
                  <div className="mt-2 flex items-center text-xs text-gray-500">
                    <span>Created: {formatDate(task.created_at)}</span>
                    {task.updated_at !== task.created_at && (
                      <span className="ml-4">
                        Updated: {formatDate(task.updated_at)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {/* Status Change Buttons */}
                  <div className="flex items-center space-x-1">
                    {task.status !== 'todo' && (
                      <button
                        onClick={() => onStatusChange(task.id, 'todo')}
                        className="p-1 text-gray-400 hover:text-gray-600"
                        title="Mark as To Do"
                      >
                        <DocumentTextIcon className="h-4 w-4" />
                      </button>
                    )}
                    {task.status !== 'in_progress' && (
                      <button
                        onClick={() => onStatusChange(task.id, 'in_progress')}
                        className="p-1 text-gray-400 hover:text-yellow-600"
                        title="Mark as In Progress"
                      >
                        <ClockIcon className="h-4 w-4" />
                      </button>
                    )}
                    {task.status !== 'completed' && (
                      <button
                        onClick={() => onStatusChange(task.id, 'completed')}
                        className="p-1 text-gray-400 hover:text-green-600"
                        title="Mark as Completed"
                      >
                        <CheckCircleIcon className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Edit and Delete Buttons */}
                  <button
                    onClick={() => onEdit(task)}
                    className="p-1 text-gray-400 hover:text-indigo-600"
                    title="Edit task"
                  >
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(task.id)}
                    className="p-1 text-gray-400 hover:text-red-600"
                    title="Delete task"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
