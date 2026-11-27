import { describe, expect, it } from "vitest";
import { prepareRequest } from "@/lib/service-copy";

describe("prepared request", () => {
  it("uses the selected language and entered details", () => {
    const text = prepareRequest("me", { name: "Ana", contact: "+382", service: 3, comment: "Budva" });
    expect(text).toContain("Vaše ime: Ana");
    expect(text).toContain("Briga o nekretninama");
    expect(text).toContain("O zadatku: Budva");
  });
  it("prepares a Russian application with the chosen moving service", () => {
    expect(prepareRequest("ru", { name: "Иван", contact: "@ivan", service: 0, comment: "Тиват" })).toContain("Выберите услугу: Переезды");
  });
  it("prepares a Ukrainian application including the supplied contact", () => {
    expect(prepareRequest("ua", { name: "Олена", contact: "@olena", service: 2, comment: "Бар" })).toContain("Контакт: @olena");
  });
});