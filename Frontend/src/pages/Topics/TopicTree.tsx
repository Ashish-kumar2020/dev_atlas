
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Folder,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import type { TOPIC } from "./topic.types";
import type { NOTES } from "../Notes/notes.types";

import AddTopic from "./AddTopic";
import EditTopic from "./EditTopic";
import NoteWorkspace from "../Notes/NoteWorkspace";
import TopicNotes from "./TopicNotes";

import { Dialog, DialogTrigger } from "../../../@/components/ui/dialog";

import { useDeleteTopic } from "./topic.queries";
import { handleApiError } from "@/api/handleApiError";

type TopicTreeProps = {
  topics: TOPIC[];
  subjectId: string;
  parentTopicId?: string | null;
};

type TopicTreeBranchProps = {
  topics: TOPIC[];
  subjectId: string;
  parentTopicId?: string | null;
  onOpenNote: (note: NOTES) => void;
};

const TopicTreeBranch = ({
  topics,
  subjectId,
  parentTopicId = null,
  onOpenNote,
}: TopicTreeBranchProps) => {
  const [collapsedTopics, setCollapsedTopics] = useState<string[]>([]);
  const [deletingTopicId, setDeletingTopicId] = useState<string | null>(null);

  const deleteTopic = useDeleteTopic();

  const currentTopics = topics.filter(
    (topic) => topic.parent_topic_id === parentTopicId,
  );

  const toggleTopic = (id: string) => {
    setCollapsedTopics((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id],
    );
  };

  const handleDeleteTopic = async (topicId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this topic? Its subtopics and associated notes may also be affected.",
    );

    if (!confirmed) return;

    setDeletingTopicId(topicId);

    try {
      await deleteTopic.mutateAsync(topicId);

      toast.success("Topic deleted successfully");
    } catch (error: unknown) {
      toast.error(
        handleApiError(error, "Failed to delete topic"),
      );
    } finally {
      setDeletingTopicId(null);
    }
  };

  if (currentTopics.length === 0) return null;

  return (
    <div className="space-y-1">
      {currentTopics.map((topic) => {
        const isExpanded = !collapsedTopics.includes(topic.id);

        const hasChildren = topics.some(
          (item) => item.parent_topic_id === topic.id,
        );

        const isDeleting = deletingTopicId === topic.id;

        return (
          <div key={topic.id}>
            {/* Topic row */}
            <div className="group flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-[#111c2b]">
              <button
                type="button"
                onClick={() => toggleTopic(topic.id)}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                {hasChildren ? (
                  isExpanded ? (
                    <ChevronDown className="size-3.5 shrink-0 text-slate-500" />
                  ) : (
                    <ChevronRight className="size-3.5 shrink-0 text-slate-500" />
                  )
                ) : (
                  <span className="w-3.5 shrink-0" />
                )}

                <Folder className="size-4 shrink-0 text-blue-400" />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-slate-300">
                    {topic.topic_name}
                  </p>

                  {topic.description && (
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {topic.description}
                    </p>
                  )}
                </div>
              </button>

              {/* Topic actions */}
              <div className="flex items-center gap-1">
                {/* Edit Topic */}
                <EditTopic topic={topic} />

                {/* Delete Topic */}
                <button
                  type="button"
                  title="Delete topic"
                  disabled={isDeleting}
                  onClick={() => handleDeleteTopic(topic.id)}
                  className="rounded-md p-1.5 text-slate-500 hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Trash2 className="size-3.5" />
                </button>

                {/* Add Subtopic */}
                <Dialog>
                  <DialogTrigger
                    render={
                      <button
                        type="button"
                        title="Add subtopic"
                        className="rounded-md p-1.5 text-slate-500 hover:bg-blue-500/10 hover:text-blue-400"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    }
                  />

                  <AddTopic
                    subjectId={subjectId}
                    parentTopicId={topic.id}
                  />
                </Dialog>
              </div>
            </div>

            {/* Notes underneath the topic */}
            {isExpanded && (
              <TopicNotes
                topicId={topic.id}
                onOpenNote={onOpenNote}
              />
            )}

            {/* Nested topics */}
            {isExpanded && hasChildren && (
              <div className="ml-5 border-l border-[#252d39] pl-3">
                <TopicTreeBranch
                  topics={topics}
                  subjectId={subjectId}
                  parentTopicId={topic.id}
                  onOpenNote={onOpenNote}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const TopicTree = ({
  topics,
  subjectId,
}: TopicTreeProps) => {
  const [selectedNote, setSelectedNote] = useState<NOTES | null>(null);

  const handleOpenNote = (note: NOTES) => {
    setSelectedNote(note);
  };

  const handleBackToTopics = () => {
    setSelectedNote(null);
  };

  if (selectedNote) {
    return (
      <NoteWorkspace
        key={selectedNote.notes_id}
        note={selectedNote}
        onBack={handleBackToTopics}
      />
    );
  }

  return (
    <TopicTreeBranch
      topics={topics}
      subjectId={subjectId}
      parentTopicId={null}
      onOpenNote={handleOpenNote}
    />
  );
};

export default TopicTree;
