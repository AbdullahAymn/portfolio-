"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type OsTheme = "crt" | "win95";

export interface PetToastState {
  id: number;
  message: string;
  icon: string;
}

interface OsContextValue {
  theme: OsTheme;
  setTheme: (next: OsTheme) => void;
  toggleTheme: () => void;
  crtEnabled: boolean;
  setCrtEnabled: (enabled: boolean) => void;
  toggleCrt: () => void;
  petVisible: boolean;
  setPetVisible: (visible: boolean) => void;
  petToast: PetToastState | null;
  petJumpKey: number;
  triggerPet: (message?: string, icon?: string) => void;
  pokePet: () => void;
  trackTypingBurst: () => void;
}

const OsContext = createContext<OsContextValue | null>(null);

const PET_LINES = [
  "Abdullah is a Front-End Engineer building 12+ federated ERP web apps at CoreVera!",
  "Bonus workflow: He can also jump into React Native / Expo mobile apps when needed.",
  "Extra versatility: Hands-on with Azure CI/CD, Docker, Nginx & .NET Auth APIs!",
  "Joke: Never deploy on Friday... unless Playwright tests pass!",
  "Tip: Click VIEW CV or type 'open cv' in the Home CLI anytime!",
  "Fun fact: His shared UI npm package runs on semantic-release.",
];

const DIZZY_LINES = [
  "@_@ Hey! Stop poking my pixels — Achievement: Serial Pet Clicker (+10 XP)!",
  "@_@ Easy! I'm only 11×10 pixels, I'm ticklish!",
];

const SHOCK_LINES = [
  "O_O 120 WPM detected! Even Azure CI can't build that fast!",
  "O_O Slow down keyboard warrior — you're shaking my CRT scanlines!",
  "O_O Writing a whole ERP spec in one sitting? Respect!",
];

function getTimeGreeting(): string {
  const now = new Date();
  const h = now.getHours();
  const timeStr = now.toTimeString().slice(0, 5);
  if (h < 5) {
    return `Clock check (${timeStr} AM): Late-night dev hours — grab coffee!`;
  }
  if (h < 12) {
    return `Good morning (${timeStr})! Fresh sprint, fresh TypeScript builds.`;
  }
  if (h < 18) {
    return `Clock check (${timeStr}): Peak shipping hours at CoreVera!`;
  }
  return `Evening shift (${timeStr})! Great time to inspect Abdullah's projects.`;
}

export function OsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<OsTheme>("crt");
  const [crtEnabled, setCrtEnabledState] = useState(true);
  const [petVisible, setPetVisible] = useState(true);
  const [petToast, setPetToast] = useState<PetToastState | null>(null);
  const [petJumpKey, setPetJumpKey] = useState(0);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const keyResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const petIdxRef = useRef(0);
  const toastIdRef = useRef(0);
  const clickBurstRef = useRef(0);
  const keyBurstRef = useRef(0);

  // Sync theme attribute to <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Restore saved preferences asynchronously so we avoid sync setState in effect
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const savedTheme = window.localStorage.getItem("abdullah_os_theme");
        if (savedTheme === "crt" || savedTheme === "win95") {
          setThemeState(savedTheme);
        }
        const savedCrt = window.localStorage.getItem("abdullah_os_crt");
        if (savedCrt === "off") {
          setCrtEnabledState(false);
        } else if (
          savedCrt === null &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          setCrtEnabledState(false);
        }
      } catch {
        // Ignore storage access errors in restricted browser contexts
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (clickResetRef.current) clearTimeout(clickResetRef.current);
      if (keyResetRef.current) clearTimeout(keyResetRef.current);
    };
  }, []);

  const setTheme = useCallback((next: OsTheme) => {
    setThemeState(next);
    try {
      window.localStorage.setItem("abdullah_os_theme", next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "crt" ? "win95" : "crt");
  }, [theme, setTheme]);

  const setCrtEnabled = useCallback((enabled: boolean) => {
    setCrtEnabledState(enabled);
    try {
      window.localStorage.setItem("abdullah_os_crt", enabled ? "on" : "off");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleCrt = useCallback(() => {
    setCrtEnabled(!crtEnabled);
  }, [crtEnabled, setCrtEnabled]);

  const triggerPet = useCallback((message?: string, icon = "♥") => {
    const idx = petIdxRef.current++;
    let nextMessage = message;
    if (!nextMessage) {
      nextMessage =
        idx % 4 === 3
          ? getTimeGreeting()
          : PET_LINES[idx % PET_LINES.length];
    }

    toastIdRef.current += 1;
    setPetJumpKey((k) => k + 1);
    setPetToast({
      id: toastIdRef.current,
      message: nextMessage,
      icon,
    });

    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setPetToast(null);
    }, 3600);
  }, []);

  const pokePet = useCallback(() => {
    clickBurstRef.current += 1;
    if (clickResetRef.current) clearTimeout(clickResetRef.current);
    clickResetRef.current = setTimeout(() => {
      clickBurstRef.current = 0;
    }, 1600);

    if (clickBurstRef.current >= 4) {
      const dizzy = DIZZY_LINES[clickBurstRef.current % DIZZY_LINES.length];
      triggerPet(dizzy, "@");
      return;
    }
    triggerPet(undefined, "♥");
  }, [triggerPet]);

  const trackTypingBurst = useCallback(() => {
    keyBurstRef.current += 1;
    if (keyResetRef.current) clearTimeout(keyResetRef.current);
    keyResetRef.current = setTimeout(() => {
      keyBurstRef.current = 0;
    }, 1400);

    if (keyBurstRef.current === 10) {
      const line = SHOCK_LINES[petIdxRef.current % SHOCK_LINES.length];
      triggerPet(line, "!");
    }
  }, [triggerPet]);

  return (
    <OsContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        crtEnabled,
        setCrtEnabled,
        toggleCrt,
        petVisible,
        setPetVisible,
        petToast,
        petJumpKey,
        triggerPet,
        pokePet,
        trackTypingBurst,
      }}
    >
      {children}
    </OsContext.Provider>
  );
}

export function useOs(): OsContextValue {
  const ctx = useContext(OsContext);
  if (!ctx) {
    throw new Error("useOs must be used inside <OsProvider>.");
  }
  return ctx;
}
