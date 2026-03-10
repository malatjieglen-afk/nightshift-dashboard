import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

const priorityOrder = { High: 1, Medium: 2, Low: 3 };

export default function NightShiftDashboard() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");
  const [shiftStart] = useState(19); // 19:00 example night shift
  const [shiftEnd] = useState(7);

  useEffect(() => {
    const saved = localStorage.getItem("nightShiftTasksV2");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("nightShiftTasksV2", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      text,
      priority,
      category,
      completed: false,
      created: new Date().toISOString()
    };

    setTasks([...tasks, newTask]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const categories = ["General", "Reception", "Admin", "Urgent"];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold"
      >
        Night Shift Operations Dashboard
      </motion.h1>

      <Card>
        <CardHeader>
          <CardTitle>Shift Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Progress value={progress} />
          <p className="text-sm">
            {completedCount} of {tasks.length} tasks completed
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Add Task</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-2">
          <Input
            placeholder="Enter task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <select
            className="border rounded-xl px-2"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
            className="border rounded-xl px-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <Button onClick={addTask}>Add Task</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {sortedTasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between border-b pb-2"
            >
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                />

                <div>
                  <p
                    className={
                      task.completed ? "line-through opacity-60" : ""
                    }
                  >
                    {task.text}
                  </p>

                  <p className="text-xs opacity-70">
                    {task.category} • {task.priority}
                  </p>
                </div>
              </div>

              <Button
                variant="destructive"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </Button>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Automation Ideas (Next Upgrade)</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-1">
          <p>• Auto-create routine shift tasks</p>
          <p>• Daily reset at end of shift</p>
          <p>• Export shift report</p>
          <p>• Cloud sync across devices</p>
          <p>• Reminder notifications for urgent tasks</p>
        </CardContent>
      </Card>
    </div>
  );
}
