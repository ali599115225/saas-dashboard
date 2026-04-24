"use client";

import { useState, useEffect } from "react";
import {
  fetchProfile,
  updateProfile,
  changePassword,
  updateAvatar,
  toggleTwoFactor,
  fetchUserActivity,
} from "@/lib/profileApi";

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activityLoading, setActivityLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetchProfile();
    if (res.success) setProfile(res.data);
    setLoading(false);
  }

  async function loadActivity() {
    setActivityLoading(true);
    const res = await fetchUserActivity();
    if (res.success) setActivity(res.data);
    setActivityLoading(false);
  }

  async function saveProfile(data) {
    const res = await updateProfile(data);
    setMessage(res.message);
    await load();
  }

  async function savePassword(data) {
    const res = await changePassword(data);
    setMessage(res.message);
  }

  async function saveAvatar(avatar) {
    const res = await updateAvatar({ avatar });
    setMessage(res.message);
    await load();
  }

  async function saveTwoFactor(enabled) {
    const res = await toggleTwoFactor({ enabled });
    setMessage(res.message);
    await load();
  }

  useEffect(() => {
    load();
    loadActivity();
  }, []);

  return {
    profile,
    activity,
    loading,
    activityLoading,
    message,
    saveProfile,
    savePassword,
    saveAvatar,
    saveTwoFactor,
  };
}
