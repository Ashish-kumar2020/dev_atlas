
import { useState } from "react";
import DOMPurify from "dompurify";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Save,
  X,
  Clock,
  BookOpen,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "../../../@/components/ui/button";
import NotesEditor from "@/components/notes-editor/NotesEditor";

import { useEditNotes, useDeleteNotes } from "./notes.queries";
import type { NOTES } from "./notes.types";

type NoteWorkspaceProps = {
  note: NOTES;
  onBack: () => void;
};

const NoteWorkspace = ({
  note,
  onBack,
}: NoteWorkspaceProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(
    note.description ?? "",
  );

  const editNotes = useEditNotes();
  const deleteNotes = useDeleteNotes();

  const handleCancelEdit = () => {
    setTitle(note.title);
    setDescription(note.description ?? "");
    setIsEditing(false);
  };

  const handleSaveNote = async () => {
    if (!title.trim()) {
      toast.error("Note title is required");
      return;
    }

    try {
      await editNotes.mutateAsync({
        notes_id: note.notes_id,
        payload: {
          title: title.trim(),
          description,
          topic_id: note.topic_id,
        },
      });

      toast.success("Note updated successfully");
      setIsEditing(false);
    } catch (error) {
      console.error("UPDATE NOTE ERROR:", error);
      toast.error("Failed to update note");
    }
  };

  const handleDeleteNote = async () => {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this note? This action cannot be undone.",
    );

    if (!shouldDelete) return;

    try {
      await deleteNotes.mutateAsync(note.notes_id);

      toast.success("Note deleted successfully");
      onBack();
    } catch (error) {
      console.error("DELETE NOTE ERROR:", error);
      toast.error("Failed to delete note");
    }
  };

  const sanitizedDescription = DOMPurify.sanitize(
    note.description ?? "",
  );

  return (
    <div className="min-h-full w-full">
      {/* Top navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-5">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to topics
        </Button>

        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button
                variant="outline"
                size="sm"
                disabled={editNotes.isPending}
                onClick={handleCancelEdit}
                className="border-zinc-800 bg-zinc-900 text-zinc-300"
              >
                <X className="mr-2 size-4" />
                Cancel
              </Button>

              <Button
                size="sm"
                disabled={editNotes.isPending || !title.trim()}
                onClick={handleSaveNote}
                className="bg-slate-200 text-zinc-900 hover:bg-white"
              >
                <Save className="mr-2 size-4" />
                {editNotes.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
              >
                <Pencil className="mr-2 size-4" />
                Edit
              </Button>

              <Button
                variant="outline"
                size="sm"
                disabled={deleteNotes.isPending}
                onClick={handleDeleteNote}
                className="border-zinc-800 bg-zinc-900 text-red-400 hover:bg-red-950/30 hover:text-red-300"
              >
                <Trash2 className="mr-2 size-4" />
                {deleteNotes.isPending ? "Deleting..." : "Delete"}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Note content */}
      <div className="mx-auto w-full max-w-4xl py-10 lg:py-14">
        <div className="mb-8 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
          <BookOpen className="size-3.5" />
          Personal Knowledge Base
        </div>

        {isEditing ? (
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            className="w-full border-b border-zinc-800 bg-transparent pb-4 text-3xl font-semibold tracking-tight text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-zinc-500 sm:text-4xl"
          />
        ) : (
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            {note.title}
          </h1>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-zinc-500">
          <span className="flex items-center gap-2">
            <BookOpen className="size-3.5" />
            Learning Notes
          </span>

          <span className="flex items-center gap-2">
            <Clock className="size-3.5" />
            Saved note
          </span>
        </div>

        <div className="my-8 border-t border-zinc-800" />

        {isEditing ? (
          <div className="space-y-3">
            <p className="text-sm font-medium text-zinc-300">
              Description
            </p>

            <NotesEditor
              content={description}
              onChange={setDescription}
              placeholder="Write your note..."
            />
          </div>
        ) : (
          <article
            className="prose prose-invert max-w-none
              prose-headings:font-semibold
              prose-headings:text-zinc-100
              prose-p:leading-8
              prose-p:text-zinc-300
              prose-strong:text-zinc-100
              prose-code:text-slate-200
              prose-pre:border
              prose-pre:border-zinc-800
              prose-pre:bg-zinc-900
              prose-li:text-zinc-300"
            dangerouslySetInnerHTML={{
              __html: sanitizedDescription,
            }}
          />
        )}

        <div className="mt-14 border-t border-zinc-800 pt-5">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to topics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NoteWorkspace;
