
import { useState } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";

import { Button } from "../../../@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../@/components/ui/dialog";

import { Input } from "../../../@/components/ui/input";
import { Label } from "../../../@/components/ui/label";
import { Textarea } from "../../../@/components/ui/textarea";

import { handleApiError } from "@/api/handleApiError";


import type { TOPIC } from "./topic.types";
import type { ADD_TOPIC_PAYLOAD } from "./topic.types";
import { useEditTopic } from "./topic.queries";

type EditTopicProps = {
  topic: TOPIC;
};

const EditTopic = ({ topic }: EditTopicProps) => {
  const [open, setOpen] = useState(false);

  const [topicName, setTopicName] = useState(topic.topic_name);
  const [description, setDescription] = useState(
    topic.description ?? "",
  );

  const editTopic = useEditTopic();

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setTopicName(topic.topic_name);
      setDescription(topic.description ?? "");
    }

    setOpen(nextOpen);
  };

  const handleEditTopic = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (!topicName.trim()) {
      toast.error("Topic name is required");
      return;
    }

    const payload: ADD_TOPIC_PAYLOAD = {
      topic_name: topicName.trim(),
      description: description.trim() || null,
      subject_id: topic.subject_id,
      parent_topic_id: topic.parent_topic_id,
    };

    try {
      await editTopic.mutateAsync({
        topic_id: topic.id,
        payload,
      });

      toast.success("Topic updated successfully");
      setOpen(false);
    } catch (error: unknown) {
      toast.error(
        handleApiError(error, "Failed to update topic"),
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <button
            type="button"
            title="Edit topic"
            onClick={(e) => e.stopPropagation()}
            className="rounded-md p-1.5 text-slate-500 hover:bg-blue-500/10 hover:text-blue-400"
          >
            <Pencil className="size-3.5" />
          </button>
        }
      />

      <DialogContent className="gap-0 overflow-hidden border border-zinc-800 bg-zinc-950 p-0 text-zinc-100 shadow-2xl sm:max-w-120">
        <DialogHeader className="border-b border-zinc-800 px-6 py-5">
          <DialogTitle className="text-lg font-semibold text-white">
            Edit topic
          </DialogTitle>

          <DialogDescription className="text-sm text-zinc-400">
            Update your topic name and description.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleEditTopic}>
          <div className="space-y-5 px-6 py-6">
            <div className="space-y-2">
              <Label className="text-sm text-zinc-200">
                Topic name
              </Label>

              <Input
                value={topicName}
                onChange={(e) => setTopicName(e.target.value)}
                placeholder="Enter topic name"
                required
                className="h-10 border-zinc-800 bg-zinc-900/70 text-zinc-100"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-zinc-200">
                Description
              </Label>

              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter topic description"
                rows={4}
                className="resize-y border-zinc-800 bg-zinc-900/70 text-zinc-100"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-zinc-800 bg-zinc-900/40 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={editTopic.isPending || !topicName.trim()}
              className="bg-blue-600 text-white hover:bg-blue-500"
            >
              {editTopic.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditTopic;
