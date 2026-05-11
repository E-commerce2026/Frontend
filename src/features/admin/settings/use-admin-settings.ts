import { useEffect, useMemo, useState } from "react";
import type { AdminBanner } from "./types";
import {
  deleteAdminBanner,
  getAdminBanners,
  uploadAdminBanners,
} from "./api";

export function useAdminSettings() {
  const [items, setItems] = useState<AdminBanner[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingBannerId, setDeletingBannerId] = useState("");

  async function refreshBanners() {
    try {
      setLoading(true);
      const response = await getAdminBanners();
      setItems(response?.items ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refreshBanners();
  }, []);

  async function handleUpload() {
    try {
      if (!files.length) return;
      setUploading(true);

      const formData = new FormData();

      files.forEach((file) => formData.append("images", file));

      const response = await uploadAdminBanners(formData);

      setItems(response?.items ?? []);
      setFiles([]);
    } catch (e) {
      console.log(e);
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(bannerId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this banner?",
    );

    if (!confirmed) return;

    try {
      setDeletingBannerId(bannerId);
      const response = await deleteAdminBanner(bannerId);
      setItems(response?.items ?? []);
    } finally {
      setDeletingBannerId("");
    }
  }

  const fileCountLabel = useMemo(() => {
    if (!files.length) return "No files selected";
    if (files.length === 1) return files[0].name;

    return `${files.length} files selected`;
  }, [files]);

  return {
    items,
    files,
    setFiles,
    fileCountLabel,
    loading,
    setLoading,
    refreshBanners,
    handleUpload,
    handleDelete,
    uploading,
    deletingBannerId,
  };
}
