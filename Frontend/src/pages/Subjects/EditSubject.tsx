import { useState } from "react";
import { Pencil } from "lucide-react";

import { Button } from "../../../@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../@/components/ui/dialog";

import { useEditSubject } from "./subject.queries";
import type { SubjectEntries } from "./subject.types";

type EditSubjectProps = {
  subject: SubjectEntries;
};

const EditSubject = ({ subject }: EditSubjectProps) => {
  const [open, setOpen] = useState(false);
  const [subjectName, setSubjectName] = useState(subject.subject_name);
  const [description, setDescription] = useState(
    subject.description ?? "",
  );

  const editSubject = useEditSubject();

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setSubjectName(subject.subject_name);
      setDescription(subject.description ?? "");
    }

    setOpen(nextOpen);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!subjectName.trim()) return;

    try {
      await editSubject.mutateAsync({
        subject_id: subject.id,
        payload: {
          subject_name: subjectName.trim(),
          description: description.trim(),
        },
      });

      setOpen(false);
    } catch (error) {
      console.error("Failed to update subject:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <button
            type="button"
            title="Edit subject"
            className="rounded-md p-2 text-slate-500 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <Pencil className="size-4" />
          </button>
        }
      />

      <DialogContent className="border-[#252d39] bg-[#0b111b] text-slate-100">
        <DialogHeader>
          <DialogTitle>Edit Subject</DialogTitle>
          <DialogDescription className="text-slate-500">
            Update your subject name and description.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-300">
              Subject Name
            </label>

            <input
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              required
              className="h-10 w-full rounded-lg border border-[#29313d] bg-[#080d15] px-3 text-sm text-slate-100 outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full resize-none rounded-lg border border-[#29313d] bg-[#080d15] p-3 text-sm text-slate-100 outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-[#29313d] bg-transparent text-slate-300 hover:bg-[#172131]"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={editSubject.isPending || !subjectName.trim()}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              {editSubject.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>

          {editSubject.isError && (
            <p className="text-sm text-red-400">
              {editSubject.error instanceof Error
                ? editSubject.error.message
                : "Failed to update subject"}
            </p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditSubject;