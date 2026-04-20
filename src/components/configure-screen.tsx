"use client";

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowLeft,
  GripVertical,
  Loader2,
  Plus,
  Trash2,
  Undo2,
  Upload,
  X,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { LoadingPage } from "~/components/loading-page";
import { Mascot } from "~/components/mascot";
import { Button } from "~/components/ui/button";
import { useFriends, type Friend } from "~/lib/friend-context";
import { sanitizeFriendName } from "~/lib/friend-name";
import { playSecondaryPress } from "~/lib/sound";
import { useFocusTrap } from "~/lib/use-focus-trap";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface FriendRow {
  /** DB id, or undefined for newly added (unsaved) friends. */
  id?: number;
  /** Stable client key for React + dnd-kit. */
  clientKey: string;
  name: string;
  isActive: boolean;
  order: number;

  /** Current image source for display. */
  imageSrc: string | null;
  /** File to upload on save. */
  pendingFile: File | null;
  /** Tracks what to do with the image on save. */
  imageAction: "keep" | "delete" | "upload";
  /** Staged for deletion. */
  markedForDeletion: boolean;
}

let nextClientKey = 0;
function makeClientKey() {
  return `new_${nextClientKey++}`;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function friendsToRows(friends: Friend[]): FriendRow[] {
  return friends.map((f) => ({
    id: f.id,
    clientKey: `saved_${f.id}`,
    name: f.name,
    isActive: f.isActive,
    order: f.order,
    imageSrc: f.image,
    pendingFile: null,
    imageAction: "keep" as const,
    markedForDeletion: false,
  }));
}

function rowsAreDirty(current: FriendRow[], saved: FriendRow[]): boolean {
  if (current.length !== saved.length) return true;
  for (let i = 0; i < current.length; i++) {
    const c = current[i]!;
    const s = saved[i]!;
    if (
      c.clientKey !== s.clientKey ||
      c.name !== s.name ||
      c.isActive !== s.isActive ||
      c.order !== s.order ||
      c.imageAction !== s.imageAction ||
      c.markedForDeletion !== s.markedForDeletion
    ) {
      return true;
    }
  }
  return false;
}

// ---------------------------------------------------------------------------
// SortableRow
// ---------------------------------------------------------------------------

interface SortableRowProps {
  row: FriendRow;
  onNameChange: (key: string, name: string) => void;
  onActiveChange: (key: string, active: boolean) => void;
  onImageSelect: (key: string, file: File) => void;
  onImageDelete: (key: string) => void;
  onDelete: (key: string) => void;
  onUndoDelete: (key: string) => void;
  nameError: boolean;
}

function SortableRow({
  row,
  onNameChange,
  onActiveChange,
  onImageSelect,
  onImageDelete,
  onDelete,
  onUndoDelete,
  nameError,
}: SortableRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: row.clientKey });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`border-border bg-card flex items-center gap-3 rounded-2xl border-2 p-3 shadow-sm transition-opacity sm:gap-4 sm:p-4 ${
        isDragging ? "z-10 shadow-lg" : ""
      } ${row.markedForDeletion ? "opacity-40" : ""}`}
    >
      {/* Drag handle */}
      <button
        type="button"
        className="text-muted-foreground hover:text-foreground focus-ring shrink-0 cursor-grab touch-none rounded active:cursor-grabbing"
        aria-label="Reorder"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-5 w-5" />
      </button>

      {/* Image thumbnail */}
      <div className="group relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
        {row.imageSrc ? (
          <Image
            src={row.imageSrc}
            alt={row.name || "Friend"}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <Mascot variant="sign" size="h-full w-full" className="p-1" />
        )}

        {/* Hover overlay */}
        {!row.markedForDeletion && (
          <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/40 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="focus-ring rounded-full bg-white/90 p-1.5 shadow"
              aria-label="Upload image"
            >
              <Upload className="h-4 w-4 text-gray-700" />
            </button>
            {row.imageSrc && (
              <>
                <button
                  type="button"
                  onClick={() => onImageDelete(row.clientKey)}
                  className="focus-ring rounded-full bg-white/90 p-1.5 shadow"
                  aria-label="Remove image"
                >
                  <X className="h-4 w-4 text-gray-700" />
                </button>
              </>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImageSelect(row.clientKey, file);
            e.target.value = "";
          }}
        />
      </div>

      {/* Name input */}
      <input
        type="text"
        value={row.name}
        onChange={(e) =>
          onNameChange(row.clientKey, sanitizeFriendName(e.target.value))
        }
        disabled={row.markedForDeletion}
        placeholder="Name..."
        className={`border-border bg-background text-foreground focus:border-primary focus-ring min-w-0 flex-1 rounded-xl border-2 px-3 py-2 text-base font-semibold transition-colors ${
          nameError ? "border-coral animate-wiggle" : ""
        }`}
      />

      {/* Active toggle */}
      <label className="flex shrink-0 items-center gap-1.5 select-none">
        <input
          type="checkbox"
          checked={row.isActive}
          onChange={(e) => onActiveChange(row.clientKey, e.target.checked)}
          disabled={row.markedForDeletion}
          className="accent-primary h-5 w-5 rounded"
        />
        <span className="text-muted-foreground hidden text-sm font-medium sm:inline">
          Active
        </span>
      </label>

      {/* Delete / Undo */}
      {row.markedForDeletion ? (
        <button
          type="button"
          onClick={() => onUndoDelete(row.clientKey)}
          className="text-primary hover:text-primary/80 focus-ring shrink-0 rounded-full p-2 transition-colors"
          aria-label="Undo delete"
        >
          <Undo2 className="h-5 w-5" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onDelete(row.clientKey)}
          className="text-muted-foreground hover:text-coral focus-ring shrink-0 rounded-full p-2 transition-colors"
          aria-label="Delete friend"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ConfigureScreen
// ---------------------------------------------------------------------------

export function ConfigureScreen() {
  const { friends, isLoading, refreshFriends } = useFriends();
  const router = useRouter();

  const [rows, setRows] = useState<FriendRow[]>([]);
  const [savedSnapshot, setSavedSnapshot] = useState<FriendRow[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [nameErrorKeys, setNameErrorKeys] = useState<Set<string>>(new Set());
  const [showLeaveDialog, setShowLeaveDialog] = useState(false);
  const leaveDialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(leaveDialogRef, showLeaveDialog);

  useEffect(() => {
    if (!showLeaveDialog) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowLeaveDialog(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showLeaveDialog]);

  // Object URL cleanup tracking.
  const objectUrlsRef = useRef<Set<string>>(new Set());

  // Initialise rows from context.
  useEffect(() => {
    if (friends.length > 0 || !isLoading) {
      const initial = friendsToRows(friends);
      setRows(initial);
      setSavedSnapshot(initial);
    }
  }, [friends, isLoading]);

  // Cleanup object URLs on unmount.
  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
    };
  }, []);

  const isDirty = useMemo(
    () => rowsAreDirty(rows, savedSnapshot),
    [rows, savedSnapshot],
  );

  // Navigation guard.
  useEffect(() => {
    if (!isDirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);

  // dnd-kit sensors.
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // -----------------------------------------------------------------------
  // Row mutation handlers
  // -----------------------------------------------------------------------

  const updateRow = useCallback((key: string, patch: Partial<FriendRow>) => {
    setRows((prev) =>
      prev.map((r) => (r.clientKey === key ? { ...r, ...patch } : r)),
    );
  }, []);

  const onNameChange = useCallback(
    (key: string, name: string) => {
      updateRow(key, { name });
      setNameErrorKeys((prev) => {
        if (!prev.has(key)) return prev;
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    },
    [updateRow],
  );

  const onActiveChange = useCallback(
    (key: string, isActive: boolean) => updateRow(key, { isActive }),
    [updateRow],
  );

  const onImageSelect = useCallback(
    (key: string, file: File) => {
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.add(url);
      updateRow(key, {
        pendingFile: file,
        imageSrc: url,
        imageAction: "upload",
      });
    },
    [updateRow],
  );

  const onImageDelete = useCallback(
    (key: string) => {
      updateRow(key, {
        pendingFile: null,
        imageSrc: null,
        imageAction: "delete",
      });
    },
    [updateRow],
  );

  const onDelete = useCallback(
    (key: string) => updateRow(key, { markedForDeletion: true }),
    [updateRow],
  );

  const onUndoDelete = useCallback(
    (key: string) => updateRow(key, { markedForDeletion: false }),
    [updateRow],
  );

  const onAddFriend = useCallback(() => {
    const maxOrder = rows.reduce((max, r) => Math.max(max, r.order), -1);
    setRows((prev) => [
      ...prev,
      {
        clientKey: makeClientKey(),
        name: "",
        isActive: true,
        order: maxOrder + 1,
        imageSrc: null,
        pendingFile: null,
        imageAction: "keep" as const,
        markedForDeletion: false,
      },
    ]);
  }, [rows]);

  const onDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setRows((prev) => {
      const oldIndex = prev.findIndex((r) => r.clientKey === active.id);
      const newIndex = prev.findIndex((r) => r.clientKey === over.id);
      const reordered = arrayMove(prev, oldIndex, newIndex);
      return reordered.map((r, i) => ({ ...r, order: i }));
    });
  }, []);

  // -----------------------------------------------------------------------
  // Validation + Save
  // -----------------------------------------------------------------------

  const validate = (): boolean => {
    const errors: string[] = [];
    const errorKeys = new Set<string>();

    const activeRows = rows.filter((r) => !r.markedForDeletion);

    // Check non-empty names.
    for (const row of activeRows) {
      if (!row.name.trim()) {
        errors.push("All friends must have a name.");
        errorKeys.add(row.clientKey);
      }
    }

    // Check max 6 active.
    const activeCount = activeRows.filter((r) => r.isActive).length;
    if (activeCount > 6) {
      errors.push("Maximum 6 active friends allowed.");
    }

    setValidationErrors([...new Set(errors)]);
    setNameErrorKeys(errorKeys);
    return errors.length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;

    setIsSaving(true);
    setValidationErrors([]);

    try {
      const formData = new FormData();

      // Determine which rows changed vs saved snapshot.
      const deletions = rows
        .filter((r) => r.markedForDeletion && r.id)
        .map((r) => r.id!);

      const changedFriends = rows.filter((r) => {
        if (r.markedForDeletion) return false;
        // New rows are always "changed".
        if (!r.id) return true;
        // Compare to saved snapshot.
        const saved = savedSnapshot.find((s) => s.clientKey === r.clientKey);
        if (!saved) return true;
        return (
          r.name !== saved.name ||
          r.isActive !== saved.isActive ||
          r.order !== saved.order ||
          r.imageAction !== "keep"
        );
      });

      const friendPayloads = changedFriends.map((r) => ({
        id: r.id,
        tempId: r.id ? undefined : r.clientKey,
        name: r.name,
        isActive: r.isActive,
        order: r.order,
        imageAction: r.imageAction,
      }));

      formData.append("friends", JSON.stringify(friendPayloads));
      formData.append("deletions", JSON.stringify(deletions));

      // Attach image files only for uploads.
      for (const row of changedFriends) {
        if (row.imageAction === "upload" && row.pendingFile) {
          const key = row.id ? `image_${row.id}` : `image_${row.clientKey}`;
          formData.append(key, row.pendingFile, "friend.webp");
        }
      }

      const res = await fetch("/api/friend/save", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const body = (await res.json()) as { error?: string };
        throw new Error(body.error ?? "Save failed");
      }

      // Refresh context with server state, then go home.
      await refreshFriends();
      router.push("/home");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save";
      setValidationErrors([message]);
      setIsSaving(false);
    }
  };

  // -----------------------------------------------------------------------
  // Navigation
  // -----------------------------------------------------------------------

  const handleBack = () => {
    if (isDirty) {
      setShowLeaveDialog(true);
      return;
    }
    router.push("/home");
  };

  // -----------------------------------------------------------------------
  // Render
  // -----------------------------------------------------------------------

  if (isLoading) {
    return <LoadingPage />;
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center gap-8 p-6 pb-12">
      <button
        type="button"
        onPointerDown={playSecondaryPress}
        onClick={handleBack}
        aria-label="Home"
        className="border-border bg-card text-card-foreground focus-ring absolute top-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl border-2 shadow transition-all hover:scale-105 active:scale-95"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <h1 className="text-primary text-3xl font-bold md:text-4xl">
        Configuration
      </h1>

      <div className="w-full max-w-3xl">
        <p className="text-muted-foreground text-center text-base leading-relaxed font-medium text-balance md:text-lg">
          Add your child&rsquo;s friends and family members so they can learn to
          spell their names.
        </p>
      </div>

      {/* Friend list */}
      <div className="flex w-full max-w-3xl flex-col gap-3">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext
            items={rows.map((r) => r.clientKey)}
            strategy={verticalListSortingStrategy}
          >
            {rows.map((row) => (
              <SortableRow
                key={row.clientKey}
                row={row}
                onNameChange={onNameChange}
                onActiveChange={onActiveChange}
                onImageSelect={onImageSelect}
                onImageDelete={onImageDelete}
                onDelete={onDelete}
                onUndoDelete={onUndoDelete}
                nameError={nameErrorKeys.has(row.clientKey)}
              />
            ))}
          </SortableContext>
        </DndContext>

        {rows.length === 0 && (
          <div className="text-muted-foreground flex flex-col items-center gap-4 py-12">
            <Mascot variant="sign" size="h-48 w-48" animation="animate-float" />
          </div>
        )}
      </div>

      {/* Validation errors */}
      {validationErrors.length > 0 && (
        <div className="w-full max-w-3xl">
          {validationErrors.map((err) => (
            <p
              key={err}
              className="text-coral text-center text-sm font-semibold"
            >
              {err}
            </p>
          ))}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex w-full max-w-3xl items-center justify-center gap-4">
        <Button
          variant="secondary"
          onClick={onAddFriend}
          className="min-h-12 gap-2 px-6 text-base md:min-h-14"
        >
          <Plus className="h-5 w-5" />
          Add Friend
        </Button>

        <Button
          onClick={() => void handleSave()}
          disabled={!isDirty || isSaving}
          className="min-h-12 gap-2 px-8 text-base md:min-h-14"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Saving…
            </>
          ) : (
            "Save Changes"
          )}
        </Button>
      </div>

      {/* Unsaved changes dialog */}
      {showLeaveDialog && (
        <div
          ref={leaveDialogRef}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close"
            onClick={() => setShowLeaveDialog(false)}
            className="bg-ink/30 absolute inset-0 backdrop-blur-sm"
          />
          <div className="bg-cloud shadow-lift relative z-10 flex w-full max-w-sm flex-col items-center gap-5 rounded-3xl p-6 sm:p-8">
            <h2 className="text-ink mb-4 text-center text-xl font-bold">
              Unsaved Changes
            </h2>
            <div className="flex w-full gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowLeaveDialog(false)}
                className="min-h-12 flex-1 text-base md:min-h-12"
              >
                Stay
              </Button>
              <Button
                onClick={() => {
                  setShowLeaveDialog(false);
                  router.push("/home");
                }}
                className="min-h-12 flex-1 text-base md:min-h-12"
              >
                Leave
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
