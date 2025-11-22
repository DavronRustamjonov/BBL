import { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Moon, Sun, User, ArrowLeft } from "lucide-react";

interface UserProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: string;
  height: string;
  weight: string;
  activityLevel: string;
  goal: string;
}

interface UserProfileProps {
  onNavigateHome: () => void;
}

export function UserProfile({ onNavigateHome }: UserProfileProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [profileData, setProfileData] = useState<UserProfileData>({
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    birthDate: "1985-03-15",
    gender: "female",
    height: "165",
    weight: "68",
    activityLevel: "active",
    goal: "lose weight",
  });

  const [isEditing, setIsEditing] = useState(true);

  const handleInputChange = (field: keyof UserProfileData, value: string) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Profile updated:", profileData);
    // Here you would typically send data to backend
    setIsEditing(false);
    setTimeout(() => setIsEditing(true), 1000);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-900"
          : "bg-gradient-to-br from-green-50 via-orange-50 to-yellow-50"
      }`}
    >
      <div className="container mx-auto px-4 py-8 lg:py-12 max-w-5xl">
        {/* Back Button */}
        <button
          onClick={onNavigateHome}
          className={`mb-6 flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105 ${
            theme === "dark"
              ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
              : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center ${
                theme === "dark"
                  ? "bg-green-700 text-white"
                  : "bg-green-500 text-white"
              }`}
            >
              <User className="w-8 h-8" />
            </div>
            <div>
              <h1
                className={`mb-1 ${
                  theme === "dark" ? "text-white" : "text-gray-900"
                }`}
              >
                User Profile
              </h1>
              <p
                className={`${
                  theme === "dark" ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Manage your personal information
              </p>
            </div>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-3 rounded-2xl transition-all duration-300 hover:scale-110 ${
              theme === "dark"
                ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
            }`}
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Profile Card */}
        <Card
          className={`rounded-2xl transition-all duration-300 ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700"
              : "bg-white shadow-lg border-gray-200"
          }`}
        >
          <form onSubmit={handleSubmit} className="p-6 lg:p-8">
            {/* Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* First Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="firstName"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  First Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  value={profileData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  required
                  className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600 text-white focus:border-green-500"
                      : "bg-white border-gray-300 focus:border-green-500"
                  }`}
                  disabled={!isEditing}
                />
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="lastName"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Last Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="lastName"
                  type="text"
                  value={profileData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  required
                  className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600 text-white focus:border-green-500"
                      : "bg-white border-gray-300 focus:border-green-500"
                  }`}
                  disabled={!isEditing}
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600 text-white focus:border-green-500"
                      : "bg-white border-gray-300 focus:border-green-500"
                  }`}
                  disabled={!isEditing}
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label
                  htmlFor="phone"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Phone <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                  className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600 text-white focus:border-green-500"
                      : "bg-white border-gray-300 focus:border-green-500"
                  }`}
                  disabled={!isEditing}
                />
              </div>

              {/* Birth Date */}
              <div className="space-y-2">
                <Label
                  htmlFor="birthDate"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Birth Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={profileData.birthDate}
                  onChange={(e) =>
                    handleInputChange("birthDate", e.target.value)
                  }
                  required
                  className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600 text-white focus:border-green-500"
                      : "bg-white border-gray-300 focus:border-green-500"
                  }`}
                  disabled={!isEditing}
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label
                  htmlFor="gender"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Gender <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={profileData.gender}
                  onValueChange={(value) => handleInputChange("gender", value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger
                    id="gender"
                    className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                      theme === "dark"
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent className={theme === "dark" ? "bg-gray-800 border-gray-700" : ""}>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">
                      Prefer not to say
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Height */}
              <div className="space-y-2">
                <Label
                  htmlFor="height"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Height (cm) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="height"
                  type="number"
                  value={profileData.height}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                  required
                  min="50"
                  max="300"
                  className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600 text-white focus:border-green-500"
                      : "bg-white border-gray-300 focus:border-green-500"
                  }`}
                  disabled={!isEditing}
                />
              </div>

              {/* Weight */}
              <div className="space-y-2">
                <Label
                  htmlFor="weight"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Weight (kg) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="weight"
                  type="number"
                  value={profileData.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                  required
                  min="20"
                  max="300"
                  className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                    theme === "dark"
                      ? "bg-gray-700 border-gray-600 text-white focus:border-green-500"
                      : "bg-white border-gray-300 focus:border-green-500"
                  }`}
                  disabled={!isEditing}
                />
              </div>

              {/* Activity Level */}
              <div className="space-y-2">
                <Label
                  htmlFor="activityLevel"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Activity Level <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={profileData.activityLevel}
                  onValueChange={(value) =>
                    handleInputChange("activityLevel", value)
                  }
                  disabled={!isEditing}
                >
                  <SelectTrigger
                    id="activityLevel"
                    className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                      theme === "dark"
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <SelectValue placeholder="Select activity level" />
                  </SelectTrigger>
                  <SelectContent className={theme === "dark" ? "bg-gray-800 border-gray-700" : ""}>
                    <SelectItem value="sedentary">
                      Sedentary (Little to no exercise)
                    </SelectItem>
                    <SelectItem value="lightly active">
                      Lightly Active (1-3 days/week)
                    </SelectItem>
                    <SelectItem value="active">
                      Active (3-5 days/week)
                    </SelectItem>
                    <SelectItem value="very active">
                      Very Active (6-7 days/week)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Goal */}
              <div className="space-y-2">
                <Label
                  htmlFor="goal"
                  className={`${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Goal <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={profileData.goal}
                  onValueChange={(value) => handleInputChange("goal", value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger
                    id="goal"
                    className={`rounded-xl border-2 transition-all duration-200 focus:scale-[1.02] ${
                      theme === "dark"
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <SelectValue placeholder="Select your goal" />
                  </SelectTrigger>
                  <SelectContent className={theme === "dark" ? "bg-gray-800 border-gray-700" : ""}>
                    <SelectItem value="lose weight">Lose Weight</SelectItem>
                    <SelectItem value="gain weight">Gain Weight</SelectItem>
                    <SelectItem value="build muscle">Build Muscle</SelectItem>
                    <SelectItem value="stay fit">Stay Fit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Update Button */}
            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                size="lg"
                className={`rounded-2xl px-12 py-6 transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  theme === "dark"
                    ? "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-900/50"
                    : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/50"
                }`}
              >
                Update Profile
              </Button>
            </div>
          </form>
        </Card>

        {/* Additional Info Card */}
        <Card
          className={`rounded-2xl mt-6 transition-all duration-300 ${
            theme === "dark"
              ? "bg-gray-800 border-gray-700"
              : "bg-white shadow-lg border-gray-200"
          }`}
        >
          <div className="p-6">
            <h3
              className={`mb-4 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Profile Summary
            </h3>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              <div
                className={`p-4 rounded-xl ${
                  theme === "dark" ? "bg-gray-700" : "bg-green-50"
                }`}
              >
                <p className="text-sm mb-1">BMI</p>
                <p
                  className={`text-2xl ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  {(
                    Number(profileData.weight) /
                    Math.pow(Number(profileData.height) / 100, 2)
                  ).toFixed(1)}
                </p>
              </div>
              <div
                className={`p-4 rounded-xl ${
                  theme === "dark" ? "bg-gray-700" : "bg-orange-50"
                }`}
              >
                <p className="text-sm mb-1">Age</p>
                <p
                  className={`text-2xl ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  {new Date().getFullYear() -
                    new Date(profileData.birthDate).getFullYear()}
                </p>
              </div>
              <div
                className={`p-4 rounded-xl ${
                  theme === "dark" ? "bg-gray-700" : "bg-yellow-50"
                }`}
              >
                <p className="text-sm mb-1">Activity</p>
                <p
                  className={`text-sm capitalize ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  {profileData.activityLevel}
                </p>
              </div>
              <div
                className={`p-4 rounded-xl ${
                  theme === "dark" ? "bg-gray-700" : "bg-green-50"
                }`}
              >
                <p className="text-sm mb-1">Goal</p>
                <p
                  className={`text-sm capitalize ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  {profileData.goal}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}