"use client";

import AdminLayout from "@/components/admin/AdminLayout";
import Input from "@/components/admin/Input";
import RichTextEditor from "@/components/admin/RichTextEditor";
import Textarea from "@/components/admin/Textarea";
import { createArticle } from "@/lib/firebase/articles";
import { generateSlug } from "@/lib/utils/slug";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewArticlePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    thumbnailUrl: "",
    author: "",
    tags: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Validation des champs requis
      if (
        !formData.title.trim() ||
        !formData.slug.trim() ||
        !formData.excerpt.trim() ||
        !formData.content.trim() ||
        !formData.author.trim()
      ) {
        setError("Veuillez remplir tous les champs requis.");
        setIsSubmitting(false);
        return;
      }

      const tagsArray = formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

      await createArticle({
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        excerpt: formData.excerpt.trim(),
        content: formData.content.trim(),
        thumbnailUrl: formData.thumbnailUrl.trim() || "",
        author: formData.author.trim(),
        tags: tagsArray,
      });

      router.push("/admin/articles");
      router.refresh();
    } catch (err: any) {
      setError(
        err.message ||
          "Une erreur est survenue lors de la création de l'article."
      );
      console.error("Erreur détaillée:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Créer un nouvel article
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Titre"
            type="text"
            value={formData.title}
            onChange={handleTitleChange}
            required
          />

          <Input
            label="Slug (généré automatiquement, modifiable)"
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            required
          />

          <Input
            label="Auteur"
            type="text"
            value={formData.author}
            onChange={(e) =>
              setFormData({ ...formData, author: e.target.value })
            }
            required
          />

          <Input
            label="URL de l'image de couverture"
            type="url"
            value={formData.thumbnailUrl}
            onChange={(e) =>
              setFormData({ ...formData, thumbnailUrl: e.target.value })
            }
            placeholder="https://example.com/image.jpg"
          />

          <Textarea
            label="Extrait"
            value={formData.excerpt}
            onChange={(e) =>
              setFormData({ ...formData, excerpt: e.target.value })
            }
            rows={3}
            required
          />

          <RichTextEditor
            label="Contenu"
            value={formData.content}
            onChange={(value) => setFormData({ ...formData, content: value })}
          />

          <Input
            label="Tags (séparés par des virgules)"
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            placeholder="technologie, développement, web"
          />

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {isSubmitting ? "Création..." : "Créer l'article"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition-colors font-semibold"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
