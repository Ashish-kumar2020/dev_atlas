export type ADD_NOTES_PAYLOAD = {
  title: string;
  description?: string;
  topic_id: string;
};

export type NOTES = {
  notes_id: string;
  title: string;
  description?: string | null;
  topic_id: string;
  topic_name?: string;
  subject_id?: string;
  subject_name?: string;
};

export type NOTES_CREATE_RESPONSE = {
  message: string;
  notesCreation: NOTES;
};

export type NOTES_LIST_RESPONSE = {
  message: string;
  notesData: NOTES[];
};

export type NOTES_DELETE_RESPONSE = {
  message: string;
  deletedNotes: NOTES;
};

export type NOTES_UPDATE_RESPONSE = {
  message: string;
  updatedNotes: NOTES;
};

export type EDIT_NOTES_PAYLOAD = {
  notes_id: string;
  payload: ADD_NOTES_PAYLOAD;
};