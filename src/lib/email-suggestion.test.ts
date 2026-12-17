import { describe, expect, it } from "vitest";
import { suggestEmail } from "./email-suggestion";

describe("suggestEmail", () => {
  it.each([
    ["joao@gmailail.comr", "joao@gmail.com"],
    ["joao@gmail.con", "joao@gmail.com"],
    ["joao@gmail.com.br", "joao@gmail.com"],
    ["joao@gmial.com", "joao@gmail.com"],
    ["joao@gmal.com", "joao@gmail.com"],
    ["Joao.Silva@GMAI.COM ", "Joao.Silva@gmail.com"],
    ["joao@hotmal.com", "joao@hotmail.com"],
    ["joao@hotmail.co", "joao@hotmail.com"],
    ["joao@outlok.com", "joao@outlook.com"],
    ["joao@yahoo.combr", "joao@yahoo.com.br"],
  ])("sugere a correção de %j", (input, expected) => {
    expect(suggestEmail(input)).toBe(expected);
  });

  it.each([
    "joao@gmail.com",
    "joao@GMAIL.com",
    "joao@hotmail.com",
    "joao@hotmail.com.br",
    "joao@hotmail.fr",
    "joao@outlook.com.br",
    "joao@yahoo.com.br",
    "joao@ymail.com",
    "joao@email.com",
    "joao@mail.com",
    "joao@uol.com.br",
    "joao@bol.com.br",
    "joao@semed.manaus.am.gov.br",
    "joao",
    "",
  ])("não mexe em %j", (input) => {
    expect(suggestEmail(input)).toBeNull();
  });
});
