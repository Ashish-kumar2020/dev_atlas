
import { Plus } from "lucide-react";

import { Button } from "../../../@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
} from "../../../@/components/ui/dialog";
import type { NOTES } from "../Notes/notes.types";
import { useNotes } from "../Notes/notes.queries";
import NotesInput from "../Notes/NotesInput";
import NoteCard from "../Notes/NoteCard";



type TopicNotesProps = {
  topicId: string;
  onOpenNote: (note: NOTES) => void;
};

const TopicNotes = ({
  topicId,
  onOpenNote,
}: TopicNotesProps) => {
  const { data, isLoading, isError } = useNotes();

  const topicNotes =
    data?.notesData?.filter(
      (note) => note.topic_id === topicId,
    ) ?? [];

  return (
    <div className="ml-9 mt-1 space-y-1 border-l border-zinc-800 pl-4">
      {isLoading && (
        <p className="px-3 py-2 text-xs text-zinc-500">
          Loading notes...
        </p>
      )}

      {isError && (
        <p className="px-3 py-2 text-xs text-red-400">
          Failed to load notes.
        </p>
      )}

      {!isLoading && !isError && topicNotes.length === 0 && (
        <p className="px-3 py-2 text-xs text-zinc-500">
          No notes added yet.
        </p>
      )}

      {topicNotes.map((note) => (
        <NoteCard
          key={note.notes_id}
          note={note}
          onClick={onOpenNote}
        />
      ))}

      <Dialog>
        <DialogTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              className="h-8 px-3 text-xs text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200"
            >
              <Plus className="mr-1.5 size-3.5" />
              Add Note
            </Button>
          }
        />

        <NotesInput topicId={topicId} />
      </Dialog>
    </div>
  );
};

export default TopicNotes;
