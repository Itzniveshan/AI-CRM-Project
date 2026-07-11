import { useState } from "react";
import {
  Paper,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";

import { createInteraction } from "../services/interactionService";

function InteractionForm({ onSuccess }) {
  const [form, setForm] = useState({
    doctor_name: "",
    hospital: "",
    meeting_date: "",
    discussion: "",
    summary: "",
    follow_up: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await createInteraction(form);

      alert("Interaction Added Successfully!");

      setForm({
        doctor_name: "",
        hospital: "",
        meeting_date: "",
        discussion: "",
        summary: "",
        follow_up: "",
      });

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error(error);
      alert("Failed to save interaction.");
    }
  };

  return (
    <Paper sx={{ p: 3, mt: 4 }}>
      <Typography variant="h6" mb={2}>
        Add New Interaction
      </Typography>

      <Stack spacing={2}>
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
          type="date"
          name="meeting_date"
          value={form.meeting_date}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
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
          type="date"
          name="follow_up"
          value={form.follow_up}
          onChange={handleChange}
          InputLabelProps={{ shrink: true }}
        />

        <Button
          variant="contained"
          onClick={handleSubmit}
        >
          Save Interaction
        </Button>
      </Stack>
    </Paper>
  );
}

export default InteractionForm;