
import { FileText, ArrowUpRight } from "lucide-react";

import type { NOTES } from "./notes.types";

type NoteCardProps = {
  note: NOTES;
  onClick: (note: NOTES) => void;
};

const NoteCard = ({ note, onClick }: NoteCardProps) => {
  const plainDescription = (note.description ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (
    <button
      type="button"
      onClick={() => onClick(note)}
      className="group flex w-full items-center justify-between gap-4 rounded-lg border border-transparent px-3 py-3 text-left transition-colors hover:border-zinc-800 hover:bg-zinc-900/70"
    >
      <div className="flex min-w-0 items-start gap-3">
        <div className="mt-0.5 rounded-md border border-zinc-800 bg-zinc-900 p-2">
          <FileText className="size-4 text-slate-400" />
        </div>

        <div className="min-w-0">
          <h4 className="truncate text-sm font-medium text-zinc-200 group-hover:text-white">
            {note.title}
          </h4>

          <p className="mt-1 truncate text-xs text-zinc-500">
            {plainDescription || "No description added"}
          </p>
        </div>
      </div>

      <ArrowUpRight className="size-4 shrink-0 text-zinc-600 opacity-0 transition-opacity group-hover:opacity-100" />
    </button>
  );
};

export default NoteCard;
