"use client";

import { upload } from "@vercel/blob/client";
import { ArrowLeft, Upload } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { LoadingPage } from "~/components/loading-page";
import { useAvatars } from "~/lib/avatar-context";
import { useAuth } from "~/lib/auth-context";

import {
  ALLOWED_CONTENT_TYPES,
  MAX_FILE_SIZE_BYTES,
} from "~/lib/upload-constants";

function proxyUrl(avatarId: number): string {
  return `/api/avatar/image/${avatarId}?t=${Date.now()}`;
}

export function ConfigureScreen() {
  const { user, isAuthDisabled } = useAuth();
  const {
    avatars,
    isLoading,
    updateAvatarState,
    saveAvatarImage,
    saveAvatars,
  } = useAvatars();
  const router = useRouter();
  const [isNameDirty, setIsNameDirty] = useState(false);
  const [isSavingNames, setIsSavingNames] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved" | "error">(
    "idle",
  );
  const savePromiseRef = useRef<Promise<void> | null>(null);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (isLoading) {
    return <LoadingPage />;
  }

  const handleImageUpload = async (id: number, file: File) => {
    if (!user) {
      throw new Error("You must be signed in to upload files");
    }
    if (!ALLOWED_CONTENT_TYPES.includes(file.type)) {
      throw new Error("Unsupported file type");
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new Error("Image must be smaller than 4MB");
    }

    const avatar = avatars.find((entry) => entry.id === id);
    if (!avatar) {
      console.error(`Avatar with id ${id} not found in local state`);
      return;
    }

    // In dev mode there is no real Blob store; store the image as a data URL in DB.
    if (isAuthDisabled) {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      await saveAvatarImage(id, dataUrl);
      updateAvatarState(id, avatar.name, proxyUrl(id));
      return;
    }

    const extension = file.type.split("/")[1];
    if (!extension) {
      throw new Error("Could not determine file extension from MIME type");
    }
    const pathname = `${user.id}/${crypto.randomUUID()}.${extension}`;
    const uploadedBlob = await upload(pathname, file, {
      access: "private",
      handleUploadUrl: "/api/avatar/upload-token",
    });

    await saveAvatarImage(id, uploadedBlob.url);
    updateAvatarState(id, avatar.name, proxyUrl(id));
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
      setSaveStatus("idle");
      try {
        await saveAvatars();
        setIsNameDirty(false);
        setSaveStatus("saved");
      } catch (error) {
        console.error("Failed to save avatar names", error);
        setSaveStatus("error");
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
    <main className="bg-background flex min-h-screen flex-col items-center gap-8 p-6 pb-12">
      <div className="relative flex w-full max-w-3xl items-center justify-center">
        <button
          onClick={() => void handleBack()}
          disabled={isSavingNames}
          className="border-border bg-card text-card-foreground absolute left-0 flex items-center gap-2 rounded-2xl border-2 px-5 py-3 text-base font-semibold shadow transition-all hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ArrowLeft className="h-5 w-5" />
          Home
        </button>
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
        {avatars.map((avatar, index) => (
          <div
            key={avatar.id}
            className="border-border bg-card flex flex-col items-center gap-4 rounded-3xl border-2 p-6 shadow-lg"
          >
            <div
              className="group border-border bg-muted relative h-32 w-32 cursor-pointer overflow-hidden rounded-2xl border-2"
              onClick={() => fileInputRefs.current[index]?.click()}
            >
              <Image
                src={avatar.image}
                alt={avatar.name}
                fill
                className="object-cover transition-opacity group-hover:opacity-60"
                unoptimized
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                <Upload className="text-foreground h-8 w-8" />
              </div>
              <input
                ref={(element) => {
                  fileInputRefs.current[index] = element;
                }}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    void handleImageUpload(avatar.id, file);
                  }
                }}
              />
            </div>
            <input
              type="text"
              value={avatar.name}
              onChange={(event) => {
                updateAvatarState(avatar.id, event.target.value, avatar.image);
                setIsNameDirty(true);
                setSaveStatus("idle");
              }}
              onBlur={() => {
                void persistNamesIfDirty();
              }}
              className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border-2 px-4 py-3 text-center text-lg font-semibold transition-colors outline-none"
              placeholder="Enter name..."
            />
          </div>
        ))}
      </div>
    </main>
  );
}
