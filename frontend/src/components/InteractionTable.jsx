import { useEffect, useState } from "react";
import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Typography,
} from "@mui/material";

import {
  getInteractions,
  deleteInteraction,
} from "../services/interactionService";

import EditInteractionDialog from "./EditInteractionDialog";

function InteractionTable({ refresh }) {
  const [interactions, setInteractions] = useState([]);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedInteraction, setSelectedInteraction] = useState(null);

  useEffect(() => {
    loadInteractions();
  }, [refresh]);

  const loadInteractions = async () => {
    try {
      const data = await getInteractions();
      setInteractions(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this interaction?")) return;

    try {
      await deleteInteraction(id);
      loadInteractions();
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  const handleEdit = (interaction) => {
    setSelectedInteraction(interaction);
    setOpenEdit(true);
  };

  return (
    <>
      <Paper sx={{ mt: 4, p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Recent Interactions
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Doctor</b></TableCell>
              <TableCell><b>Hospital</b></TableCell>
              <TableCell><b>Meeting Date</b></TableCell>
              <TableCell><b>Discussion</b></TableCell>
              <TableCell><b>Summary</b></TableCell>
              <TableCell><b>Follow Up</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {interactions.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.doctor_name}</TableCell>
                <TableCell>{item.hospital}</TableCell>
                <TableCell>{item.meeting_date}</TableCell>
                <TableCell>{item.discussion}</TableCell>
                <TableCell>{item.summary}</TableCell>
                <TableCell>{item.follow_up}</TableCell>

                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{ mr: 1 }}
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <EditInteractionDialog
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        interaction={selectedInteraction}
        onSuccess={loadInteractions}
      />
    </>
  );
}

export default InteractionTable;