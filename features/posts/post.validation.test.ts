import { describe, expect, it } from "vitest";
import { commentSchema, idSchema, postSchema } from "./post.validation";

const article = {
  topicId: "react",
  title: "Premiers pas avec React",
  content: "Un article sur les composants.",
};

describe("Article", () => {
  it("accepte un article complet et retire les espaces autour du texte", () => {
    expect(postSchema.parse({
      topicId: article.topicId,
      title: `  ${article.title}  `,
      content: `  ${article.content}  `,
    })).toEqual(article);
  });

  it.each(["topicId", "title", "content"])("refuse un article dont le champ %s est vide", (field) => {
    expect(postSchema.safeParse({ ...article, [field]: "   " }).success).toBe(false);
  });

  it("refuse un identifiant de thème mal formé", () => {
    expect(postSchema.safeParse({ ...article, topicId: "thème react" }).success).toBe(false);
  });
});

describe("Commentaire", () => {
  it("retire les espaces autour du commentaire", () => {
    expect(commentSchema.parse("  Merci pour l’article !  ")).toBe("Merci pour l’article !");
  });

  it("refuse un commentaire composé uniquement d’espaces", () => {
    expect(commentSchema.safeParse("   ").success).toBe(false);
  });

  it("refuse un commentaire absent", () => {
    expect(commentSchema.safeParse(null).success).toBe(false);
  });

  it("refuse un identifiant d’article mal formé", () => {
    expect(idSchema.safeParse("article/1").success).toBe(false);
  });
});
