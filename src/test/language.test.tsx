import { useState } from "react";
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider, useLanguage } from "@/lib/language";

afterEach(cleanup);

describe("Website language rules", () => {
  it("defaults to Georgian on each first load without browser-language detection", () => {
    const { result } = renderHook(() => useLanguage(), { wrapper: LanguageProvider });
    expect(result.current.language).toBe("ka");
    expect(document.documentElement.lang).toBe("ka");
  });

  it("switches between English and Georgian without remounting page state", () => {
    const { result } = renderHook(
      () => {
        const language = useLanguage();
        const [selectedCategory, selectCategory] = useState("classics");
        return { ...language, selectedCategory, selectCategory };
      },
      { wrapper: LanguageProvider },
    );
    act(() => result.current.selectCategory("khachapuri"));
    act(() => result.current.setLanguage("en"));
    expect(result.current.language).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(result.current.selectedCategory).toBe("khachapuri");
    act(() => result.current.setLanguage("ka"));
    expect(result.current.language).toBe("ka");
    expect(document.documentElement.lang).toBe("ka");
    expect(result.current.selectedCategory).toBe("khachapuri");
  });

  it("applies a language change immediately without waiting for a transition timer", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useLanguage(), { wrapper: LanguageProvider });

    const pendingTransition = setTimeout(() => {}, 620);
    act(() => result.current.setLanguage("en"));

    expect(result.current.language).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(vi.getTimerCount()).toBe(1);

    clearTimeout(pendingTransition);
    vi.useRealTimers();
  });
});
