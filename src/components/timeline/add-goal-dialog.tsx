"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GOAL_TEMPLATES, GOAL_COLORS } from "@/data/goal-templates";
import { createGoal, createGoalFromTemplate } from "@/actions/goal-actions";

export function AddGoalDialog() {
  const router = useRouter();
  const [showDialog, setShowDialog] = useState(false);
  const [mode, setMode] = useState<"custom" | "template">("template");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("#10b981");

  const handleCreateCustomGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("color", color);

    await createGoal(formData);
    setName("");
    setDescription("");
    setColor("#10b981");
    setShowDialog(false);
    router.refresh();
  };

  const handleCreateFromTemplate = async (templateIndex: number) => {
    await createGoalFromTemplate(templateIndex);
    setShowDialog(false);
    router.refresh();
  };

  if (!showDialog) {
    return (
      <Button onClick={() => setShowDialog(true)} className="w-full sm:w-auto">
        <Plus className="h-4 w-4 mr-2" />
        Add Goal
      </Button>
    );
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>Add New Goal</CardTitle>
        <CardDescription>Choose a template or create a custom goal</CardDescription>

        <div className="flex gap-2 mt-4">
          <Button
            variant={mode === "template" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("template")}
          >
            From Template
          </Button>
          <Button
            variant={mode === "custom" ? "default" : "outline"}
            size="sm"
            onClick={() => setMode("custom")}
          >
            Custom Goal
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        {mode === "template" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {GOAL_TEMPLATES.map((template, index) => (
              <button
                key={index}
                onClick={() => handleCreateFromTemplate(index)}
                className="text-left p-3 rounded-lg border hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: template.color }}
                  />
                  <h4 className="font-medium text-sm">{template.name}</h4>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {template.description}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {template.subtasks.length} subtasks
                </p>
              </button>
            ))}
          </div>
        ) : (
          <form onSubmit={handleCreateCustomGoal} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Goal Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Custom Planning Task"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Optional description..."
              />
            </div>

            <div className="space-y-2">
              <Label>Color</Label>
              <div className="flex flex-wrap gap-2">
                {GOAL_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setColor(c.value)}
                    className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                      color === c.value ? "border-foreground scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: c.value }}
                    title={c.label}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button type="submit">Create Goal</Button>
              <Button type="button" variant="outline" onClick={() => setShowDialog(false)}>
                Cancel
              </Button>
            </div>
          </form>
        )}

        {mode === "template" && (
          <Button
            variant="outline"
            className="w-full mt-4"
            onClick={() => setShowDialog(false)}
          >
            Cancel
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
