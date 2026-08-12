"use client";

import {
  Check,
  LogOut,
  RotateCcw,
  Trash2,
  Users,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { LegalLinks } from "~/components/legal-links";
import { Button } from "~/components/ui/button";
import { useAuth } from "~/lib/auth-context";
import { useFriends } from "~/lib/friend-context";
import { useFocusTrap } from "~/lib/use-focus-trap";
import { usePending } from "~/lib/pending-context";
import { playModalClose, playModalOpen } from "~/lib/sound";
import { useSound } from "~/lib/use-sound";
import { deleteAccountAction } from "~/server/actions/account";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

type DeleteStage = "idle" | "gating" | "deleting";

function makeGateQuestion() {
  const a = 5 + Math.floor(Math.random() * 7);
  const b = 5 + Math.floor(Math.random() * 7);
  return { a, b, answer: a + b };
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { signOut } = useAuth();
  const { friends, isFriendOnCooldown, resetPlayedFriends } = useFriends();
  const { navigate } = usePending();
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);
  const { enabled: soundEnabled, toggle: toggleSound } = useSound();

  const [deleteStage, setDeleteStage] = useState<DeleteStage>("idle");
  const [gate, setGate] = useState(() => makeGateQuestion());
  const [gateInput, setGateInput] = useState("");
  const [gateError, setGateError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [playedFriendsReset, setPlayedFriendsReset] = useState(false);

  const hasPlayedFriends = friends.some((friend) =>
    isFriendOnCooldown(friend.id),
  );

  const requestClose = useCallback(() => {
    playModalClose();
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (open) {
      playModalOpen();
      router.prefetch("/configure");
    }
  }, [open, router]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, requestClose]);

  useEffect(() => {
    if (!open) {
      setDeleteStage("idle");
      setGateInput("");
      setGateError(false);
      setErrorMessage(null);
      setPlayedFriendsReset(false);
    }
  }, [open]);

  const gatePrompt = useMemo(() => `What is ${gate.a} + ${gate.b}?`, [gate]);

  if (!open) return null;

  const startDelete = () => {
    setGate(makeGateQuestion());
    setGateInput("");
    setGateError(false);
    setDeleteStage("gating");
  };

  const submitGate = async (event: React.FormEvent) => {
    event.preventDefault();
    if (Number(gateInput.trim()) !== gate.answer) {
      setGateError(true);
      return;
    }
    setDeleteStage("deleting");
    setErrorMessage(null);
    const result = await deleteAccountAction();
    if (result.error) {
      setErrorMessage(result.error);
      setDeleteStage("idle");
      return;
    }
    signOut();
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close settings"
        onClick={requestClose}
        className="bg-ink/30 absolute inset-0 backdrop-blur-sm"
      />
      <div className="bg-cloud shadow-lift relative z-10 flex w-full max-w-md flex-col gap-5 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <h2
            id="settings-title"
            className="text-ink text-2xl font-bold sm:text-3xl"
          >
            Settings
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={requestClose}
            className="text-ink hover:bg-primary-soft focus-ring flex h-11 w-11 items-center justify-center rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            variant="secondary"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            className="min-h-14 justify-start px-5 text-base md:min-h-14"
          >
            {soundEnabled ? (
              <Volume2 className="h-5 w-5" />
            ) : (
              <VolumeX className="h-5 w-5" />
            )}
            {soundEnabled ? "Sound On" : "Sound Off"}
          </Button>

          <Button
            variant="secondary"
            onClick={() => {
              requestClose();
              navigate("/configure");
            }}
            className="min-h-14 justify-start px-5 text-base md:min-h-14"
          >
            <Users className="h-5 w-5" />
            Configure Friends
          </Button>

          <Button
            variant="secondary"
            disabled={!hasPlayedFriends}
            onClick={() => {
              resetPlayedFriends();
              setPlayedFriendsReset(true);
            }}
            className="min-h-14 justify-start px-5 text-base md:min-h-14"
          >
            {playedFriendsReset ? (
              <Check className="h-5 w-5" />
            ) : (
              <RotateCcw className="h-5 w-5" />
            )}
            {playedFriendsReset
              ? "Played Friends Reset"
              : "Reset Played Friends"}
          </Button>

          <Button
            variant="secondary"
            onClick={() => {
              requestClose();
              signOut();
            }}
            className="min-h-14 justify-start px-5 text-base md:min-h-14"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </Button>

          {deleteStage === "idle" && (
            <Button
              variant="secondary"
              onClick={startDelete}
              className="min-h-14 justify-start px-5 text-base md:min-h-14"
            >
              <Trash2 className="h-5 w-5" />
              Delete Account
            </Button>
          )}

          {deleteStage === "gating" && (
            <form
              onSubmit={(event) => void submitGate(event)}
              className="border-fog bg-cream flex flex-col gap-3 rounded-2xl border-2 p-4"
            >
              <p className="text-ink text-sm font-semibold">
                To confirm you&rsquo;re a grown-up, answer this:
              </p>
              <label className="text-ink flex flex-col gap-2 text-lg font-bold">
                {gatePrompt}
                <input
                  autoFocus
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={gateInput}
                  onChange={(event) => {
                    setGateInput(event.target.value);
                    setGateError(false);
                  }}
                  className={`border-fog bg-cloud focus-visible:border-primary focus-ring rounded-xl border-2 px-4 py-3 text-xl font-semibold transition-colors ${
                    gateError ? "border-coral animate-wiggle" : ""
                  }`}
                />
              </label>
              {gateError && (
                <p className="text-coral text-sm font-semibold">
                  Not quite — try again.
                </p>
              )}
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button
                  variant="secondary"
                  onClick={() => setDeleteStage("idle")}
                  className="min-h-12 px-5 text-base md:min-h-12"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="min-h-12 px-5 text-base md:min-h-12"
                >
                  <Trash2 className="h-5 w-5" />
                  Delete
                </Button>
              </div>
            </form>
          )}

          {deleteStage === "deleting" && (
            <p className="text-ink text-center text-sm font-semibold">
              Deleting your account…
            </p>
          )}

          {errorMessage && (
            <p className="text-coral text-sm font-semibold">{errorMessage}</p>
          )}
        </div>

        <div className="border-fog border-t pt-4">
          <LegalLinks />
        </div>
      </div>
    </div>
  );
}
