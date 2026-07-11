import { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
} from "@mui/material";

import { sendMessage } from "../services/chatService";

function ChatPage() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = async () => {
    if (!message.trim()) return;

    try {
      const aiReply = await sendMessage(message);
      setReply(aiReply);
    } catch (err) {
      console.error(err);
      setReply("Error communicating with AI.");
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          🤖 Pharma CRM AI Assistant
        </Typography>

        <TextField
          fullWidth
          label="Ask the AI..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          multiline
          rows={3}
        />

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={handleSend}
        >
          Send
        </Button>

        {reply && (
          <Box
            sx={{
              mt: 3,
              p: 2,
              bgcolor: "#f5f5f5",
              borderRadius: 2,
            }}
          >
            <Typography variant="h6">
              AI Response
            </Typography>

            <Typography>
              {reply}
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
}

export default ChatPage;