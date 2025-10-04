"use client"

import type React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Circle, ListTodo, Plus, Trash2 } from "lucide-react"
import { useState } from "react"
import { AddTaskDialog } from "@/components/dialogs/add-task-dialog"
import { DeleteTaskDialog } from "@/components/dialogs/delete-task-dialog"

interface Task{
  id: number,
  task: string,
  type: string,
  priority: string,
  completed: boolean,
  completedAt: string,
  assignedTo: string,
  dueDate: Date,
  dueTime: string,
}

const initialTasks:any = [
  
  /* {
    id: 1,
    task: "Review lab results for John Doe",
    type: "lab",
    priority: "high",
    completed: true,
    completedAt: "9:15 AM",
    assignedTo: "me",
    dueDate: new Date(),
    dueTime: "10:00 AM",
  },
  {
    id: 2,
    task: "Call Sarah Johnson about prescription",
    type: "call",
    priority: "medium",
    completed: true,
    completedAt: "10:30 AM",
    assignedTo: "me",
    dueDate: new Date(),
    dueTime: "11:00 AM",
  },
  {
    id: 3,
    task: "Complete discharge summary for Maria Garcia",
    type: "documentation",
    priority: "high",
    completed: false,
    dueTime: "2:00 PM",
    assignedTo: "me",
    dueDate: new Date(),
  },
  {
    id: 4,
    task: "Review patient intake forms",
    type: "review",
    priority: "low",
    completed: true,
    completedAt: "8:45 AM",
    assignedTo: "me",
    dueDate: new Date(),
    dueTime: "9:00 AM",
  },
  {
    id: 5,
    task: "Update medication list for Emily Chen",
    type: "medication",
    priority: "high",
    completed: false,
    dueTime: "4:00 PM",
    assignedTo: "me",
    dueDate: new Date(),
  },
  {
    id: 6,
    task: "Prepare notes for tomorrow's cases",
    type: "preparation",
    priority: "medium",
    completed: false,
    dueTime: "End of day",
    assignedTo: "me",
    dueDate: new Date(),
  }, */
]

export function OutstandingItems() {
  const [tasks, setTasks] = useState(initialTasks)
  const [addTaskOpen, setAddTaskOpen] = useState(false)
  const [deleteTaskOpen, setDeleteTaskOpen] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null)
  const [hoveredTask, setHoveredTask] = useState<number | null>(null)

  // Filter to only show tasks assigned to "me"
  const myTasks = tasks.filter((task:Task) => task.assignedTo === "me")

  const sortedTasks = [...myTasks].sort((a, b) => {
    if (a.completed && !b.completed) return 1
    if (!a.completed && b.completed) return -1
    // Basic priority sorting
    const priorityValues: Record<string, number> = { high: 3, medium: 2, low: 1 }
    return (priorityValues[b.priority as keyof typeof priorityValues] || 0) - (priorityValues[a.priority as keyof typeof priorityValues] || 0)
  })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  const toggleTaskCompletion = (taskId: number) => {
    setTasks((prevTasks:Task[]) =>
      prevTasks.map((task:Task) =>
        task.id === taskId
          ? {
              ...task,
              completed: !task.completed,
              completedAt: !task.completed
                ? new Date().toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                  })
                : undefined,
            }
          : task,
      ),
    )
  }

  const addTask = (newTask: {
    task: string
    priority: "high" | "medium" | "low"
    assignedTo: "me" | "assistant"
    dueDate: Date
    dueTime: string
  }) => {
    const task = {
      id: Math.max(...tasks.map((t:any) => t.id)) + 1,
      ...newTask,
      type: "general",
      completed: false,
    }
    setTasks((prevTasks:Task[]) => [...prevTasks, task])
  }

  const deleteTask = (taskId: number) => {
    setTasks((prevTasks:Task[]) => prevTasks.filter((task) => task.id !== taskId))
    setDeleteTaskOpen(false)
    setTaskToDelete(null)
  }

  const handleDeleteClick = (taskId: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setTaskToDelete(taskId)
    setDeleteTaskOpen(true)
  }

  return (
    <>
      <Card className="w-full bg-white/60 backdrop-blur-sm border border-slate-200/50 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-bold text-slate-900 flex items-center justify-between">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-slate-600" />
              Today's Tasks
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-blue-100 text-blue-600 hover:text-blue-700"
              onClick={() => setAddTaskOpen(true)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
        {tasks.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ListTodo className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">No Tasks Yet</h3>
              <p className="text-sm text-slate-500 mb-4">
                Create your first task to stay organized and track your daily activities.
              </p>
              <Button onClick={() => setAddTaskOpen(true)} size="sm" className="bg-slate-800 hover:bg-slate-900">
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>
          ) : (
          sortedTasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center space-x-3 p-3 hover:bg-white/60 rounded-lg cursor-pointer transition-colors group relative"
              onMouseEnter={() => setHoveredTask(task.id)}
              onMouseLeave={() => setHoveredTask(null)}
            >
              <Button
                variant="ghost"
                size="sm"
                className="h-5 w-5 p-0 hover:bg-blue-100 flex-shrink-0"
                onClick={() => toggleTaskCompletion(task.id)}
              >
                {task.completed ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                )}
              </Button>

              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium mb-1 ${
                    task.completed ? "text-slate-600 line-through" : "text-slate-700 group-hover:text-slate-900"
                  }`}
                >
                  {task.task}
                </p>
                <div className="flex items-center space-x-2">
                  {task.completed ? (
                    <Badge variant="outline" className="text-xs bg-green-50 text-green-600 border-green-200">
                      completed
                    </Badge>
                  ) : (
                    <Badge variant="outline" className={`text-xs ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </Badge>
                  )}
                  <span className="text-xs text-slate-500">
                    {task.completed ? `at ${task.completedAt}` : `Due: ${task.dueTime}`}
                  </span>
                </div>
              </div>

              {/* Delete button - only show on hover and for non-completed tasks */}
              {hoveredTask === task.id && !task.completed && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 absolute right-2 top-3 flex-shrink-0"
                  onClick={(e) => handleDeleteClick(task.id, e)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              )}
            </div>
          )))}
        </CardContent>
      </Card>

      <AddTaskDialog open={addTaskOpen} onOpenChange={setAddTaskOpen} onAddTask={addTask} />

      <DeleteTaskDialog
        open={deleteTaskOpen}
        onOpenChange={setDeleteTaskOpen}
        onConfirm={() => taskToDelete && deleteTask(taskToDelete)}
        taskName={taskToDelete ? tasks.find((t:Task) => t.id === taskToDelete)?.task || "" : ""}
      />
    </>
  )
}
