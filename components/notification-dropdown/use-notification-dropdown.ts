"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotifications } from "@/store/reducers/notification-slice";
import type { AppDispatch, RootState } from "@/store/store";

export const useNotificationDropdown = () => {
const dispatch = useDispatch<AppDispatch>();
const { notifications, unreadCount, loading } = useSelector((state: RootState) => state.notification);
useEffect(() => {
    // Fetch only unread notifications, limit 5 for dropdown
    dispatch(fetchNotifications({ isRead: false, limit: 5 }));
  }, [dispatch]);
  return { dispatch, notifications, unreadCount, loading };
};
