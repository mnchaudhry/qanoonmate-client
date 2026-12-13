"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotifications } from "@/store/reducers/notification-slice";
import type { AppDispatch, RootState } from "@/store/store";

export const useNotificationsPage = () => {
const dispatch = useDispatch<AppDispatch>();
const router = useRouter();
const { notifications, unreadCount, loading, meta } = useSelector((state: RootState) => state.notification);
const [selectedIds, setSelectedIds] = useState<string[]>([]);
const [filterRead, setFilterRead] = useState<string>("all");
const [filterType, setFilterType] = useState<string>("all");
const [viewMode, setViewMode] = useState<"list" | "grid">("list");
const [searchQuery, setSearchQuery] = useState<string>("");
useEffect(() => {
    const filters: any = { limit: 50 };

    if (filterRead === "read") filters.isRead = true;
    if (filterRead === "unread") filters.isRead = false;
    if (filterType !== "all") filters.type = filterType;
    if (searchQuery.trim()) filters.search = searchQuery.trim();

    dispatch(fetchNotifications(filters));
  }, [dispatch, filterRead, filterType, searchQuery]);
  return { dispatch, router, notifications, unreadCount, loading, meta, selectedIds, setSelectedIds, filterRead, setFilterRead, filterType, setFilterType, viewMode, setViewMode, searchQuery, setSearchQuery };
};
