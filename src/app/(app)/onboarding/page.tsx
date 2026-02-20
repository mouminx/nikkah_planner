"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CULTURAL_GROUP_LABELS } from "@/lib/constants";

const steps = ["Wedding Details", "Cultural Profile", "Your Role"];

const culturalGroups = Object.entries(CULTURAL_GROUP_LABELS);

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 1: Wedding details
  const [brideFirstName, setBrideFirstName] = useState("");
  const [brideLastName, setBrideLastName] = useState("");
  const [groomFirstName, setGroomFirstName] = useState("");
  const [groomLastName, setGroomLastName] = useState("");
  const [weddingDate, setWeddingDate] = useState("");

  // Step 2: Cultural profile
  const [primaryCulture, setPrimaryCulture] = useState("");
  const [secondaryCulture, setSecondaryCulture] = useState("");

  // Step 3: Role
  const [userRole, setUserRole] = useState<"BRIDE" | "GROOM" | "PARENT_BRIDE" | "PARENT_GROOM" | "COORDINATOR">("BRIDE");

  async function handleComplete() {
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/weddings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brideFirstName,
          brideLastName,
          groomFirstName,
          groomLastName,
          weddingDate: weddingDate || null,
          primaryCulture,
          secondaryCulture: secondaryCulture || null,
          userRole,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to create wedding");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Step indicator */}
      <div className="flex items-center justify-center mb-8">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                i <= currentStep
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {i + 1}
            </div>
            <span
              className={`ml-2 text-sm ${
                i <= currentStep ? "font-medium" : "text-muted-foreground"
              }`}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <div className="w-12 h-px bg-border mx-3" />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive mb-4">
          {error}
        </div>
      )}

      {/* Step 1: Wedding Details */}
      {currentStep === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Wedding Details</CardTitle>
            <CardDescription>
              Tell us about the couple getting married
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-sm font-medium mb-3">Bride</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="brideFirst">First Name</Label>
                  <Input
                    id="brideFirst"
                    value={brideFirstName}
                    onChange={(e) => setBrideFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brideLast">Last Name</Label>
                  <Input
                    id="brideLast"
                    value={brideLastName}
                    onChange={(e) => setBrideLastName(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium mb-3">Groom</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="groomFirst">First Name</Label>
                  <Input
                    id="groomFirst"
                    value={groomFirstName}
                    onChange={(e) => setGroomFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="groomLast">Last Name</Label>
                  <Input
                    id="groomLast"
                    value={groomLastName}
                    onChange={(e) => setGroomLastName(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Approximate Wedding Date (optional)</Label>
              <Input
                id="date"
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
              />
            </div>
            <Button
              className="w-full"
              onClick={() => setCurrentStep(1)}
              disabled={!brideFirstName || !groomFirstName}
            >
              Continue
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Cultural Profile */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Cultural Profile</CardTitle>
            <CardDescription>
              Select the cultural traditions that apply to this wedding.
              This helps us suggest the right events and timeline.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Primary Culture</Label>
              <div className="grid grid-cols-2 gap-2">
                {culturalGroups.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setPrimaryCulture(value)}
                    className={`text-left px-3 py-2 rounded-md text-sm border transition-colors ${
                      primaryCulture === value
                        ? "border-primary bg-primary/10 text-primary font-medium"
                        : "border-border hover:bg-accent"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Secondary Culture (optional)</Label>
              <p className="text-xs text-muted-foreground">
                For cross-cultural weddings, select the other culture
              </p>
              <select
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={secondaryCulture}
                onChange={(e) => setSecondaryCulture(e.target.value)}
              >
                <option value="">None</option>
                {culturalGroups
                  .filter(([value]) => value !== primaryCulture)
                  .map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
              </select>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setCurrentStep(0)}
              >
                Back
              </Button>
              <Button
                className="flex-1"
                onClick={() => setCurrentStep(2)}
                disabled={!primaryCulture}
              >
                Continue
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Your Role */}
      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Role</CardTitle>
            <CardDescription>
              How are you involved in this wedding?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { value: "BRIDE" as const, label: "I am the Bride" },
              { value: "GROOM" as const, label: "I am the Groom" },
              { value: "PARENT_BRIDE" as const, label: "Parent of the Bride" },
              { value: "PARENT_GROOM" as const, label: "Parent of the Groom" },
              { value: "COORDINATOR" as const, label: "Wedding Coordinator" },
            ].map((role) => (
              <button
                key={role.value}
                type="button"
                onClick={() => setUserRole(role.value)}
                className={`w-full text-left px-4 py-3 rounded-md border transition-colors ${
                  userRole === role.value
                    ? "border-primary bg-primary/10 text-primary font-medium"
                    : "border-border hover:bg-accent"
                }`}
              >
                {role.label}
              </button>
            ))}
            <div className="flex gap-3 mt-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setCurrentStep(1)}
              >
                Back
              </Button>
              <Button
                className="flex-1"
                onClick={handleComplete}
                disabled={isLoading}
              >
                {isLoading ? "Creating..." : "Create Wedding"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
