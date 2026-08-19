import { Text, View, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import { Redirect } from "expo-router";
import PhotoCapture from "./photo";
import Profile from "./profile";
import Main from "./main";
import CalorieChart from "./calorieChart";

export default function Index() {
  return <CalorieChart />;

}
