import { describe, expect, it } from "vitest";
import {
  isMagnoliaOpenAt,
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT_INFO,
} from "@/data/magnolia-data";

describe("Georgian Cuisine Magnolia domain rules", () => {
  it("reports open daily from 09:00 to 23:30 Kutaisi time (UTC+4)", () => {
    // 05:00 UTC = 09:00 Kutaisi (open)
    expect(isMagnoliaOpenAt(new Date("2026-12-04T05:00:00Z"))).toBe(true);
    // 19:29 UTC = 23:29 Kutaisi (open)
    expect(isMagnoliaOpenAt(new Date("2026-12-04T19:29:00Z"))).toBe(true);
    // 04:59 UTC = 08:59 Kutaisi (closed)
    expect(isMagnoliaOpenAt(new Date("2026-12-04T04:59:00Z"))).toBe(false);
    // 19:30 UTC = 23:30 Kutaisi (closed)
    expect(isMagnoliaOpenAt(new Date("2026-12-04T19:30:00Z"))).toBe(false);
  });

  it("keeps the verified Kutaisi listing contact details and rating", () => {
    expect(RESTAURANT_INFO.address).toBe("1 Galaktion Tabidze St, Kutaisi 4600");
    expect(RESTAURANT_INFO.phoneDisplay).toBe("+995 514 77 88 77");
    expect(RESTAURANT_INFO.rating).toBe(4.5);
  });

  it("includes all four menu categories and required signature Georgian dishes with GEL pricing", () => {
    expect(MENU_CATEGORIES).toHaveLength(4);
    const names = MENU_ITEMS.map((item) => item.name.toLowerCase());
    expect(names.some((n) => n.includes("lamb chakapuli"))).toBe(true);
    expect(names.some((n) => n.includes("kuchmachi"))).toBe(true);
    expect(names.some((n) => n.includes("green chemkva"))).toBe(true);
    expect(names.some((n) => n.includes("khinkali"))).toBe(true);
    expect(names.some((n) => n.includes("ojakhuri"))).toBe(true);
    expect(MENU_ITEMS.every((item) => item.priceGel > 0)).toBe(true);
  });
});