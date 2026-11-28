import { describe, expect, it } from "vitest";
import { copy, messengerLinks, prepareRequest } from "@/lib/service-copy";

describe("prepared request", () => {
  it("addresses WhatsApp requests to +38268656978", () => {
    const link = new URL(messengerLinks('Заявка & детали').whatsapp);
    expect(link.origin + link.pathname).toBe('https://wa.me/38268656978');
    expect(link.searchParams.get('text')).toBe('Заявка & детали');
    expect(messengerLinks().whatsapp).toBe('https://wa.me/38268656978');
  });
  it("addresses Telegram requests to @Yevhenii_Shyianov", () => {
    const link = new URL(messengerLinks('Заявка & детали').telegram);
    expect(link.origin + link.pathname).toBe('https://t.me/Yevhenii_Shyianov');
    expect(link.searchParams.get('text')).toBe('Заявка & детали');
    expect(messengerLinks().telegram).toBe('https://t.me/Yevhenii_Shyianov');
  });
  it("uses the selected language and entered details", () => {
    const text = prepareRequest("me", { name: "Ana", contact: "+382", service: 3, comment: "Budva" });
    expect(text).toContain("Vaše ime: Ana");
    expect(text).toContain("Briga o nekretninama");
    expect(text).toContain("O zadatku: Budva");
  });
  it("shows the service name in every language", () => {
    expect(copy.ru.brand).toBe("Ваш Дом в Черногории");
    expect(copy.ua.brand).toBe("Ваш дім у Чорногорії");
    expect(copy.me.brand).toBe("Vaš dom u Crnoj Gori");
    expect(copy.ru.brandShort).toBe("Ваш Дом");
    expect(copy.me.brandTail).toBe("u Crnoj Gori");
  });
  it("prepares a Russian application with the chosen moving service", () => {
    expect(prepareRequest("ru", { name: "Иван", contact: "@ivan", service: 0, comment: "Тиват" })).toContain("Выберите услугу: Переезды");
  });
  it("prepares a Ukrainian application including the supplied contact", () => {
    expect(prepareRequest("ua", { name: "Олена", contact: "@olena", service: 2, comment: "Бар" })).toContain("Контакт: @olena");
  });
});