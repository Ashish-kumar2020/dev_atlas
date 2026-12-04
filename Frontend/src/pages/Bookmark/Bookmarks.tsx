
import { ExternalLink, FileText, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "../../../@/components/ui/button";
import { GENERIC_MESSAGE } from "@/constants/generic.constant";
import { handleApiError } from "@/api/handleApiError";

import type { BookmarkEntries, BookMarkStates } from "./bookmark.types";
import { bookmarkSchema } from "./bookmark.schema";

import {
  useAddBookmark,
  useBookmarks,
  useDeleteBookmark,
} from "./bookmark.quries";

const getSafeUrl = (link: string) => {
  try {
    const url = new URL(
      link.startsWith("http://") || link.startsWith("https://")
        ? link
        : `https://${link}`,
    );

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    return url;
  } catch {
    return null;
  }
};

const getDomain = (link: string) => {
  const url = getSafeUrl(link);

  return url ? url.hostname.replace(/^www\./, "") : link;
};

const Bookmarks = () => {
  const [bookmarkData, setBookmarkData] = useState<BookMarkStates>({
    title: "",
    bookmark_link: "",
    category_name: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof BookMarkStates, string>>
  >({});

  const [isAddFormOpen, setIsAddFormOpen] = useState(false);

  const { data, isPending, isError, error, refetch } = useBookmarks();

  const addBookmark = useAddBookmark();
  const deleteBookmark = useDeleteBookmark();

  const bookmarks: BookmarkEntries[] = data?.userBookmarkData ?? [];

  const handleBookmarkData = (
    key: keyof BookMarkStates,
    value: string,
  ) => {
    setBookmarkData((prev) => ({
      ...prev,
      [key]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [key]: undefined,
    }));
  };

  const handleSubmitBookmarkData = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const result = bookmarkSchema.safeParse(bookmarkData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        title: fieldErrors.title?.[0],
        bookmark_link: fieldErrors.bookmark_link?.[0],
        category_name: fieldErrors.category_name?.[0],
      });

      return;
    }

    setErrors({});

    try {
      await addBookmark.mutateAsync({
        ...result.data,
        category_name: result.data.category_name.trim(),
      });

      toast.success(GENERIC_MESSAGE.BOOKMARK_ADDED_SUCCESS);

      setBookmarkData({
        title: "",
        bookmark_link: "",
        category_name: "",
      });

      setIsAddFormOpen(false);
    } catch (error: unknown) {
      toast.error(
        handleApiError(error, GENERIC_MESSAGE.BOOKMARK_ADDED_FAILED),
      );
    }
  };

  const handleDeleteBookmark = (bookmarkId: string) => {
    deleteBookmark.mutate(bookmarkId, {
      onSuccess: () => {
        toast.success("Bookmark deleted successfully.");
      },
      onError: (error: unknown) => {
        toast.error(
          handleApiError(error, "Failed to delete bookmark."),
        );
      },
    });
  };

  if (isPending) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-40 animate-pulse rounded bg-white/5" />

        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-44 animate-pulse rounded-lg border border-white/8 bg-[#0D151F]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-white/8 bg-[#0D151F] p-8 text-center">
        <p className="text-sm text-slate-300">
          Failed to load bookmarks: {error.message}
        </p>

        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          className="mt-4 border-white/10"
        >
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
            Bookmarks
          </h1>

          <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
            Saved papers, engineering blogs, RFCs, and reference repositories
            linked to your subjects.
          </p>
        </div>

        <Button
          size="sm"
          onClick={() => setIsAddFormOpen((prev) => !prev)}
          className="h-9 shrink-0 bg-[#5E6AD2] px-3.5 text-[13px] font-medium text-white hover:bg-[#505BC0]"
        >
          {isAddFormOpen ? (
            <X className="mr-2 size-4" />
          ) : (
            <Plus className="mr-2 size-4" />
          )}

          {isAddFormOpen ? "Close" : "Add Bookmark"}
        </Button>
      </section>

      {isAddFormOpen && (
        <form
          onSubmit={handleSubmitBookmarkData}
          className="space-y-4 rounded-lg border border-white/8 bg-[#0D151F] p-5"
        >
          <div>
            <h2 className="text-sm font-semibold text-slate-200">
              Add a new bookmark
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Save a useful resource for later reference.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="bookmark-title"
                className="text-xs font-medium text-slate-400"
              >
                Bookmark title
              </label>

              <input
                id="bookmark-title"
                placeholder="e.g. React documentation"
                value={bookmarkData.title}
                onChange={(e) =>
                  handleBookmarkData("title", e.target.value)
                }
                className="h-10 w-full rounded-md border border-white/10 bg-[#121C28] px-3 text-sm text-slate-200 outline-none placeholder:text-slate-600 focus:border-[#5E6AD2] focus:ring-2 focus:ring-[#5E6AD2]/10"
              />

              {errors.title && (
                <p className="text-xs text-red-400">{errors.title}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="bookmark-link"
                className="text-xs font-medium text-slate-400"
              >
                Source URL
              </label>

              <input
                id="bookmark-link"
                type="url"
                placeholder="https://example.com"
                value={bookmarkData.bookmark_link}
                onChange={(e) =>
                  handleBookmarkData("bookmark_link", e.target.value)
                }
                className="h-10 w-full rounded-md border border-white/10 bg-[#121C28] px-3 text-sm text-slate-200 outline-none placeholder:text-slate-600 focus:border-[#5E6AD2] focus:ring-2 focus:ring-[#5E6AD2]/10"
              />

              {errors.bookmark_link && (
                <p className="text-xs text-red-400">
                  {errors.bookmark_link}
                </p>
              )}
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label
                htmlFor="bookmark-category"
                className="text-xs font-medium text-slate-400"
              >
                Tag
              </label>

              <input
                id="bookmark-category"
                type="text"
                placeholder="e.g. Frontend, React, System Design"
                maxLength={50}
                value={bookmarkData.category_name}
                onChange={(e) =>
                  handleBookmarkData("category_name", e.target.value)
                }
                className="h-10 w-full rounded-md border border-white/10 bg-[#121C28] px-3 text-sm text-slate-200 outline-none placeholder:text-slate-600 focus:border-[#5E6AD2] focus:ring-2 focus:ring-[#5E6AD2]/10"
              />

              {errors.category_name && (
                <p className="text-xs text-red-400">
                  {errors.category_name}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              size="sm"
              disabled={addBookmark.isPending}
              className="bg-[#5E6AD2] text-white hover:bg-[#505BC0]"
            >
              <Plus className="mr-2 size-4" />
              {addBookmark.isPending ? "Adding..." : "Save Bookmark"}
            </Button>
          </div>
        </form>
      )}

      {bookmarks.length > 0 ? (
        <section className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
          {bookmarks.map((bookmark) => {
            const safeUrl = getSafeUrl(bookmark.bookmark_link);
            const categoryName =
              bookmark.category_name?.trim() || "Generic";

            return (
              <article
                key={bookmark.id}
                className="group flex h-full flex-col justify-between gap-5 rounded-lg border border-white/8 bg-[#0D151F] p-5 transition-colors hover:border-white/15"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <FileText className="size-3.5 shrink-0" />

                    <span className="truncate font-mono">
                      {getDomain(bookmark.bookmark_link)}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h2 className="min-w-0 text-[15px] font-semibold leading-6 text-slate-200">
                      {bookmark.title}
                    </h2>

                    <span className="inline-flex shrink-0 rounded-md border border-[#5E6AD2]/20 bg-[#5E6AD2]/10 px-2.5 py-1 text-[11px] font-medium text-[#BDC2FF]">
                      {categoryName}
                    </span>
                  </div>

                  <p className="break-all text-xs leading-5 text-slate-500">
                    {bookmark.bookmark_link}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/8 pt-4">
                  {safeUrl ? (
                    <a
                      href={safeUrl.toString()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#BDC2FF] transition-colors hover:text-white"
                    >
                      Open link
                      <ExternalLink className="size-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-600">
                      Invalid URL
                    </span>
                  )}

                  <button
                    type="button"
                    aria-label={`Delete ${bookmark.title}`}
                    onClick={() => handleDeleteBookmark(bookmark.id)}
                    disabled={deleteBookmark.isPending}
                    className="rounded-md p-2 text-slate-600 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-white/10 bg-[#0D151F]/50 px-4 py-16 text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-white/5">
            <FileText className="size-5 text-slate-500" />
          </div>

          <h3 className="text-sm font-medium text-slate-300">
            No bookmarks yet
          </h3>

          <p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">
            Save useful resources here for later reference.
          </p>

          <Button
            size="sm"
            onClick={() => setIsAddFormOpen(true)}
            className="mt-4 bg-[#5E6AD2] text-white hover:bg-[#505BC0]"
          >
            <Plus className="mr-2 size-4" />
            Add your first bookmark
          </Button>
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
