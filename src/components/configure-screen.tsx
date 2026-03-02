"use client";

import { upload } from "@vercel/blob/client";
import { ArrowLeft, Save, Upload } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { LoadingPage } from "~/components/loading-page";
import { useAvatars } from "~/lib/avatar-context";
import { useAuth } from "~/lib/auth-context";

const MAX_FILE_SIZE_BYTES = 4 * 1024 * 1024;
const SUPPORTED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function ConfigureScreen() {
  const { user, isLocalhost } = useAuth();
  const { avatars, isLoading, updateAvatar, setAvatarImage, saveAvatars } =
    useAvatars();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (isLoading) {
    return <LoadingPage />;
  }

  const handleImageUpload = async (id: number, file: File) => {
    if (!user) {
      throw new Error("You must be signed in to upload files");
    }
    if (!SUPPORTED_FILE_TYPES.includes(file.type)) {
      throw new Error("Unsupported file type");
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new Error("Image must be smaller than 4MB");
    }

    const avatar = avatars.find((entry) => entry.id === id);
    if (!avatar) {
      return;
    }

    if (isLocalhost) {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      updateAvatar(id, avatar.name, dataUrl);
      await setAvatarImage(id, dataUrl);
      return;
    }

    const extension = file.type.split("/")[1] ?? "jpg";
    const pathname = `${user.id}/${crypto.randomUUID()}.${extension}`;
    const uploadedBlob = await upload(pathname, file, {
      access: "public",
      handleUploadUrl: "/api/avatar/upload",
    });

    updateAvatar(id, avatar.name, uploadedBlob.url);
    await setAvatarImage(id, uploadedBlob.url);
  };

  const handleSave = async () => {
    await saveAvatars();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <main className="bg-background flex min-h-screen flex-col items-center gap-8 p-6 pb-12">
      <h1 className="text-primary text-3xl font-bold md:text-4xl">
        Configure Friends!
      </h1>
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
              onChange={(event) =>
                updateAvatar(avatar.id, event.target.value, avatar.image)
              }
              className="border-border bg-background text-foreground focus:border-primary w-full rounded-xl border-2 px-4 py-3 text-center text-lg font-semibold transition-colors outline-none"
              placeholder="Enter name..."
            />
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => router.push("/home")}
          className="border-border bg-card text-card-foreground flex items-center gap-2 rounded-2xl border-2 px-8 py-4 text-lg font-semibold shadow transition-all hover:scale-105 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
          Back
        </button>
        <button
          onClick={() => void handleSave()}
          className={`flex items-center gap-3 rounded-2xl px-10 py-4 text-lg font-bold shadow-lg transition-all hover:scale-105 active:scale-95 ${
            saved
              ? "bg-accent text-accent-foreground"
              : "bg-primary text-primary-foreground"
          }`}
        >
          <Save className="h-6 w-6" />
          {saved ? "Saved!" : "Save"}
        </button>
      </div>
    </main>
  );
}
