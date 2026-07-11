import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
} from "@mui/material";

import { updateInteraction } from "../services/interactionService";

function EditInteractionDialog({
  open,
  onClose,
  interaction,
  onSuccess,
}) {
  const [form, setForm] = useState({
    doctor_name: "",
    hospital: "",
    meeting_date: "",
    discussion: "",
    summary: "",
    follow_up: "",
  });

  useEffect(() => {
    if (interaction) {
      setForm(interaction);
    }
  }, [interaction]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await updateInteraction(interaction.id, form);

      alert("Interaction Updated!");

      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Update Failed");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Edit Interaction</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Doctor Name"
            name="doctor_name"
            value={form.doctor_name}
            onChange={handleChange}
          />

          <TextField
            label="Hospital"
            name="hospital"
            value={form.hospital}
            onChange={handleChange}
          />

          <TextField
            label="Meeting Date"
            name="meeting_date"
            value={form.meeting_date}
            onChange={handleChange}
          />

          <TextField
            label="Discussion"
            name="discussion"
            value={form.discussion}
            onChange={handleChange}
            multiline
            rows={3}
          />

          <TextField
            label="Summary"
            name="summary"
            value={form.summary}
            onChange={handleChange}
            multiline
            rows={3}
          />

          <TextField
            label="Follow Up"
            name="follow_up"
            value={form.follow_up}
            onChange={handleChange}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default EditInteractionDialog;