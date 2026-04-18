"use client";

import { ArrowLeft, Loader2, Upload, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { LoadingPage } from "~/components/loading-page";
import { Mascot } from "~/components/mascot";
import { Button } from "~/components/ui/button";
import { useAvatars } from "~/lib/avatar-context";
import { useAuth } from "~/lib/auth-context";
import { processAvatarImageClient } from "~/lib/client-image-processing";

import {
  ALLOWED_CONTENT_TYPES,
  MAX_FILE_SIZE_BYTES,
} from "~/lib/upload-constants";

function proxyUrl(avatarId: number): string {
  return `/api/avatar/image/${avatarId}?t=${Date.now()}`;
}

export function ConfigureScreen() {
  const { user } = useAuth();
  const { avatars, isLoading, updateAvatarState, saveAvatars } = useAvatars();
  const router = useRouter();
  const [isNameDirty, setIsNameDirty] = useState(false);
  const [isSavingNames, setIsSavingNames] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<
    Record<number, "uploading" | "error" | undefined>
  >({});
  const [dragOverId, setDragOverId] = useState<number | null>(null);
  const savePromiseRef = useRef<Promise<void> | null>(null);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (isLoading) {
    return <LoadingPage />;
  }

  const flashError = (id: number) => {
    setUploadStatus((prev) => ({ ...prev, [id]: "error" }));
    setTimeout(() => {
      setUploadStatus((prev) => {
        if (prev[id] !== "error") return prev;
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 2000);
  };

  const handleImageUpload = async (id: number, file: File) => {
    const avatar = avatars.find((entry) => entry.id === id);
    if (!avatar) {
      console.error(`Avatar with id ${id} not found in local state`);
      return;
    }

    if (
      !user ||
      !ALLOWED_CONTENT_TYPES.includes(file.type) ||
      file.size > MAX_FILE_SIZE_BYTES
    ) {
      flashError(id);
      return;
    }

    setUploadStatus((prev) => ({ ...prev, [id]: "uploading" }));

    try {
      let toUpload: Blob = file;
      try {
        toUpload = await processAvatarImageClient(file);
      } catch (error) {
        console.warn(
          "Client image processing failed, uploading original",
          error,
        );
      }

      const formData = new FormData();
      formData.append("avatarId", String(id));
      formData.append("file", toUpload, "avatar.webp");

      const res = await fetch("/api/avatar/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        throw new Error("Upload failed");
      }

      updateAvatarState(id, avatar.name, proxyUrl(id));
      // Spinner stays until the <Image> fires onLoad for the new src.
    } catch (error) {
      console.error("Avatar upload failed", error);
      flashError(id);
    }
  };

  const persistNamesIfDirty = async () => {
    if (savePromiseRef.current) {
      await savePromiseRef.current;
    }
    if (!isNameDirty) {
      return;
    }

    const savePromise = (async () => {
      setIsSavingNames(true);
      try {
        await saveAvatars();
        setIsNameDirty(false);
      } catch (error) {
        console.error("Failed to save avatar names", error);
        throw error;
      } finally {
        setIsSavingNames(false);
      }
    })();

    savePromiseRef.current = savePromise;
    try {
      await savePromise;
    } finally {
      if (savePromiseRef.current === savePromise) {
        savePromiseRef.current = null;
      }
    }
  };

  const handleBack = async () => {
    try {
      await persistNamesIfDirty();
      router.push("/home");
    } catch {
      // Keep user on page to retry after failed save.
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 p-6 pb-12">
      <div className="relative flex w-full max-w-3xl items-center justify-center">
        <Button
          variant="secondary"
          onClick={() => void handleBack()}
          disabled={isSavingNames}
          aria-label="Home"
          className="absolute left-0 min-h-14 min-w-14 p-3"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-primary text-3xl font-bold md:text-4xl">
          Configure Friends!
        </h1>
      </div>
      <div className="w-full max-w-3xl">
        <p className="text-muted-foreground text-center text-base leading-relaxed font-medium text-balance md:text-lg">
          Please upload pictures of family members, friends or stuffed animals
          and enter their name. So the child will learn to spell the names of
          their loved ones.
        </p>
      </div>

      <div className="grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {avatars.map((avatar, index) => {
          const status = uploadStatus[avatar.id];
          const isUploading = status === "uploading";
          const isDefault = avatar.image.startsWith("/assets/images/avatars/");
          return (
            <div
              key={avatar.id}
              className="border-border bg-card flex flex-col items-center gap-4 rounded-3xl border-2 p-6 shadow-lg"
            >
              <div
                className={`group border-border bg-muted relative h-32 w-32 overflow-hidden rounded-2xl border-2 transition-all ${
                  isUploading ? "cursor-wait" : "cursor-pointer"
                } ${
                  dragOverId === avatar.id
                    ? "border-primary ring-primary/40 scale-105 ring-4"
                    : ""
                }`}
                onClick={() => {
                  if (!isUploading) fileInputRefs.current[index]?.click();
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  if (isUploading) return;
                  event.dataTransfer.dropEffect = "copy";
                  if (dragOverId !== avatar.id) setDragOverId(avatar.id);
                }}
                onDragEnter={(event) => {
                  event.preventDefault();
                  if (!isUploading) setDragOverId(avatar.id);
                }}
                onDragLeave={(event) => {
                  if (
                    event.currentTarget.contains(event.relatedTarget as Node)
                  ) {
                    return;
                  }
                  setDragOverId((prev) => (prev === avatar.id ? null : prev));
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragOverId((prev) => (prev === avatar.id ? null : prev));
                  if (isUploading) return;
                  const file = event.dataTransfer.files?.[0];
                  if (file) void handleImageUpload(avatar.id, file);
                }}
              >
                {isDefault ? (
                  <Mascot
                    variant="sign"
                    size="h-full w-full"
                    animation="animate-float"
                    className="p-2"
                  />
                ) : (
                  <Image
                    src={avatar.image}
                    alt={avatar.name}
                    fill
                    className="object-cover transition-opacity group-hover:opacity-60"
                    unoptimized // proxy requires auth; Next.js image optimizer can't carry session cookies
                    onLoad={() => {
                      setUploadStatus((prev) => {
                        if (prev[avatar.id] !== "uploading") return prev;
                        const next = { ...prev };
                        delete next[avatar.id];
                        return next;
                      });
                    }}
                  />
                )}
                {!isUploading && !status && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                    <Upload className="text-foreground h-8 w-8" />
                  </div>
                )}
                {isUploading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Loader2 className="h-10 w-10 animate-spin text-white" />
                  </div>
                )}
                {status === "error" && (
                  <div className="animate-flash-fade pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="rounded-full bg-white/90 p-2 shadow-lg">
                      <X className="h-10 w-10 text-red-600" strokeWidth={3} />
                    </div>
                  </div>
                )}
                <input
                  ref={(element) => {
                    fileInputRefs.current[index] = element;
                  }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={isUploading}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      void handleImageUpload(avatar.id, file);
                    }
                    event.target.value = "";
                  }}
                />
              </div>
              <input
                type="text"
                value={avatar.name}
                onChange={(event) => {
                  updateAvatarState(
                    avatar.id,
                    event.target.value,
                    avatar.image,
                  );
                  setIsNameDirty(true);
                }}
                onBlur={() => {
                  void persistNamesIfDirty();
                }}
                className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border-2 px-4 py-3 text-center text-lg font-semibold transition-colors outline-none"
                placeholder="Enter name..."
              />
            </div>
          );
        })}
      </div>
    </main>
  );
}
