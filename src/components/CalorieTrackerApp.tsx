"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Moon, Sun, Dumbbell, Salad, NotebookPen } from "lucide-react";

const BASE_TARGET = {
  calories: 1300,
  protein: 90,
  carbs: 120,
  fat: 40,
};

const DEFAULT_CHECKLIST = {
  water: false,
  prayer: false,
  journal: false,
  sunlight: false,
  noPhoneMorning: false,
  noSnacking: false,
  noTextingHim: false,
  noStalking: false,
  workout: false,
  steps: false,
  skincare: false,
  hair: false,
  outfit: false,
  read: false,
  nightPrayer: false,
  sleep: false,
};

const emptyMealItem = (meal = "first meal") => ({
  id: crypto.randomUUID(),
  meal,
  food: "",
  calories: "",
  protein: "",
  carbs: "",
  fat: "",
  note: "",
});

const MEALS = ["first meal", "snack", "last meal"];

function toNumber(value: string | number) {
  const num = parseFloat(String(value || "0"));
  return Number.isFinite(num) ? num : 0;
}

function MacroCell({ value, target, suffix = "" }: { value: number; target: number; suffix?: string }) {
  const pct = target > 0 ? Math.round((value / target) * 100) : 0;
  return (
    <div className="text-sm">
      <div className="font-medium">{value}{suffix}</div>
      <div className="text-xs text-muted-foreground">{pct}%</div>
    </div>
  );
}

function SectionHeader({ icon: Icon, title, subtitle }: { icon: React.ElementType; title: string; subtitle?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <div className="rounded-2xl border p-2">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>
      </div>
    </div>
  );
}

export default function CalorieTrackerApp() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [targets, setTargets] = useState(BASE_TARGET);
  const [stepsCount, setStepsCount] = useState(8500);
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([
    emptyMealItem("first meal"),
    emptyMealItem("snack"),
    emptyMealItem("last meal"),
  ]);
  const [checklist, setChecklist] = useState(DEFAULT_CHECKLIST);

  const groupedMeals = useMemo(() => {
    return MEALS.reduce((acc, meal) => {
      acc[meal] = items.filter((item) => item.meal === meal);
      return acc;
    }, {} as Record<string, typeof items>);
  }, [items]);

  const totals = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.calories += toNumber(item.calories);
        acc.protein += toNumber(item.protein);
        acc.carbs += toNumber(item.carbs);
        acc.fat += toNumber(item.fat);
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [items]);

  const remaining = useMemo(() => ({
    calories: targets.calories - totals.calories,
    protein: targets.protein - totals.protein,
    carbs: targets.carbs - totals.carbs,
    fat: targets.fat - totals.fat,
  }), [targets, totals]);

  const checklistProgress = useMemo(() => {
    const total = Object.keys(checklist).length;
    const done = Object.values(checklist).filter(Boolean).length;
    return { done, total, pct: Math.round((done / total) * 100) };
  }, [checklist]);

  function updateItem(id: string, field: string, value: string) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  }

  function addItem(meal: string) {
    setItems((prev) => [...prev, emptyMealItem(meal)]);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleChecklist(key: string) {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  }

  function resetDay() {
    setItems([emptyMealItem("first meal"), emptyMealItem("snack"), emptyMealItem("last meal")]);
    setChecklist(DEFAULT_CHECKLIST);
    setNotes("");
    setStepsCount(8500);
    setTargets(BASE_TARGET);
  }

  const checklistLabels: Record<string, string> = {
    water: "water + lemon",
    prayer: "prayer + Bible",
    journal: "journal",
    sunlight: "sunlight walk",
    noPhoneMorning: "no phone in morning",
    noSnacking: "no snacking",
    noTextingHim: "no texting him",
    noStalking: "no stalking",
    workout: "workout done",
    steps: "8\u201310k steps",
    skincare: "skincare",
    hair: "hair presentable",
    outfit: "outfit intentional",
    read: "read",
    nightPrayer: "night prayer",
    sleep: "sleep before 11",
  };

  function mealTotals(meal: string) {
    return (groupedMeals[meal] || []).reduce(
      (acc, item) => {
        acc.calories += toNumber(item.calories);
        acc.protein += toNumber(item.protein);
        acc.carbs += toNumber(item.carbs);
        acc.fat += toNumber(item.fat);
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle className="text-2xl">daily operating system</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    calorie tracking, discipline, grooming, movement, and mental steadiness in one view.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-[170px] rounded-2xl"
                  />
                  <Button variant="outline" className="rounded-2xl" onClick={resetDay}>
                    reset day
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <SectionHeader icon={Salad} title="daily base target" subtitle="editable daily macro targets" />
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Object.entries(targets).map(([key, value]) => (
                  <div key={key} className="rounded-2xl border p-4">
                    <div className="mb-2 text-sm capitalize text-muted-foreground">{key}</div>
                    <Input
                      type="number"
                      value={value}
                      onChange={(e) => setTargets((prev) => ({ ...prev, [key]: toNumber(e.target.value) }))}
                      className="rounded-2xl"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {MEALS.map((meal) => {
            const subtotal = mealTotals(meal);
            return (
              <Card key={meal} className="rounded-3xl shadow-sm">
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <SectionHeader icon={Plus} title={meal} subtitle="log food with calories and macros" />
                    <Button className="rounded-2xl" variant="outline" onClick={() => addItem(meal)}>
                      <Plus className="mr-2 h-4 w-4" /> add food
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {groupedMeals[meal].length === 0 ? (
                    <div className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
                      no foods logged yet.
                    </div>
                  ) : null}

                  {groupedMeals[meal].map((item) => (
                    <div key={item.id} className="grid gap-3 rounded-2xl border p-4 lg:grid-cols-[1.6fr_0.6fr_0.6fr_0.6fr_0.6fr_auto]">
                      <Input
                        placeholder="food item"
                        value={item.food}
                        onChange={(e) => updateItem(item.id, "food", e.target.value)}
                        className="rounded-2xl"
                      />
                      <Input
                        placeholder="kcal"
                        type="number"
                        value={item.calories}
                        onChange={(e) => updateItem(item.id, "calories", e.target.value)}
                        className="rounded-2xl"
                      />
                      <Input
                        placeholder="protein"
                        type="number"
                        value={item.protein}
                        onChange={(e) => updateItem(item.id, "protein", e.target.value)}
                        className="rounded-2xl"
                      />
                      <Input
                        placeholder="carbs"
                        type="number"
                        value={item.carbs}
                        onChange={(e) => updateItem(item.id, "carbs", e.target.value)}
                        className="rounded-2xl"
                      />
                      <Input
                        placeholder="fat"
                        type="number"
                        value={item.fat}
                        onChange={(e) => updateItem(item.id, "fat", e.target.value)}
                        className="rounded-2xl"
                      />
                      <Button variant="ghost" className="rounded-2xl" onClick={() => removeItem(item.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}

                  <div className="grid gap-3 rounded-2xl bg-muted/40 p-4 sm:grid-cols-4">
                    <MacroCell value={subtotal.calories} target={targets.calories} />
                    <MacroCell value={subtotal.protein} target={targets.protein} suffix="g" />
                    <MacroCell value={subtotal.carbs} target={targets.carbs} suffix="g" />
                    <MacroCell value={subtotal.fat} target={targets.fat} suffix="g" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="space-y-6">
          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <SectionHeader icon={Moon} title="remaining for the day" subtitle="live totals against your daily target" />
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border p-4">
                  <div className="text-sm text-muted-foreground">calories</div>
                  <div className="mt-1 text-2xl font-semibold">{remaining.calories}</div>
                </div>
                <div className="rounded-2xl border p-4">
                  <div className="text-sm text-muted-foreground">protein</div>
                  <div className="mt-1 text-2xl font-semibold">{remaining.protein}g</div>
                </div>
                <div className="rounded-2xl border p-4">
                  <div className="text-sm text-muted-foreground">carbs</div>
                  <div className="mt-1 text-2xl font-semibold">{remaining.carbs}g</div>
                </div>
                <div className="rounded-2xl border p-4">
                  <div className="text-sm text-muted-foreground">fat</div>
                  <div className="mt-1 text-2xl font-semibold">{remaining.fat}g</div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 rounded-2xl bg-muted/40 p-4 sm:grid-cols-4">
                <MacroCell value={totals.calories} target={targets.calories} />
                <MacroCell value={totals.protein} target={targets.protein} suffix="g" />
                <MacroCell value={totals.carbs} target={targets.carbs} suffix="g" />
                <MacroCell value={totals.fat} target={targets.fat} suffix="g" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <SectionHeader icon={Dumbbell} title="movement" subtitle="keep the body block simple and consistent" />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border p-4">
                <div className="mb-2 text-sm text-muted-foreground">steps</div>
                <Input
                  type="number"
                  value={stepsCount}
                  onChange={(e) => setStepsCount(toNumber(e.target.value))}
                  className="rounded-2xl"
                />
                <div className="mt-2 flex gap-2">
                  <Badge variant={stepsCount >= 8000 ? "default" : "secondary"}>{stepsCount >= 8000 ? "target met" : "keep moving"}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <SectionHeader icon={Sun} title="discipline checklist" subtitle="treat emotional discipline like nutrition" />
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center justify-between rounded-2xl bg-muted/40 p-4">
                <div>
                  <div className="text-sm text-muted-foreground">completion</div>
                  <div className="text-xl font-semibold">{checklistProgress.done} / {checklistProgress.total}</div>
                </div>
                <Badge>{checklistProgress.pct}%</Badge>
              </div>

              <div className="grid gap-3">
                {Object.entries(checklistLabels).map(([key, label]) => (
                  <label key={key} className="flex items-center gap-3 rounded-2xl border p-3 text-sm">
                    <Checkbox checked={checklist[key as keyof typeof checklist]} onCheckedChange={() => toggleChecklist(key)} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <SectionHeader icon={NotebookPen} title="notes" subtitle="capture patterns, prayers, or what triggered you today" />
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="today i stayed calm when..."
                className="min-h-[180px] rounded-2xl"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
