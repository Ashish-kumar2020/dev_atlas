
import { FileText, Plus } from "lucide-react";

import {
  Dialog,
  DialogTrigger,
} from "../../../@/components/ui/dialog";

import { Button } from "../../../@/components/ui/button";


import { useNotes } from "../Notes/notes.queries";
import NotesInput from "../Notes/NotesInput";

type TopicNotesProps = {
  topicId: string;
};

const TopicNotes = ({ topicId }: TopicNotesProps) => {
  const { data, isLoading, isError } = useNotes();

  const topicNotes =
    data?.notesData?.filter(
      (note) => note.topic_id === topicId,
    ) ?? [];

  return (
    <div className="ml-9 mt-2 space-y-2 border-l border-[#252d39] pl-4">
      {isLoading && (
        <p className="text-xs text-slate-500">
          Loading notes...
        </p>
      )}

      {isError && (
        <p className="text-xs text-red-400">
          Failed to load notes.
        </p>
      )}

      {!isLoading && !isError && topicNotes.length === 0 && (
        <p className="text-xs text-slate-500">
          No notes added yet.
        </p>
      )}

      {topicNotes.map((note) => (
        <div
          key={note.notes_id}
          className="group rounded-md px-3 py-2 hover:bg-[#111c2b]"
        >
          <div className="flex items-center gap-2">
            <FileText className="size-3.5 shrink-0 text-blue-400" />

            <h4 className="text-sm font-medium text-slate-300">
              {note.title}
            </h4>
          </div>

          {note.description && (
            <div
              className="ml-5 mt-1 text-xs text-slate-500 [&_p]:mb-1 [&_p:last-child]:mb-0"
              dangerouslySetInnerHTML={{
                __html: note.description,
              }}
            />
          )}
        </div>
      ))}

      <Dialog>
        <DialogTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-slate-500 hover:text-blue-400"
            >
              <Plus className="mr-1 size-3.5" />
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
