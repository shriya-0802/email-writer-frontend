import { useState } from 'react';

import axios from 'axios';

import {
  Container,
  Typography,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Button
} from '@mui/material';

import './App.css';

function App() {

  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {

    setLoading(true);
    setError('');

    try {

      const response = await axios.post(
        'http://localhost:8080/api/email/generate',
        {
          emailContent,
          tone
        }
      );

      setGeneratedReply(
        typeof response.data === 'string'
          ? response.data
          : JSON.stringify(response.data)
      );

    } catch (error) {

      setError(
        'An error occurred while generating the reply. Please try again.'
      );

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

  return (

    <Container maxWidth="sm" sx={{ py: 4 }}>

      <Typography
        variant="h3"
        component="h1"
        gutterBottom
        sx={{
          textAlign: 'center',
          mb: 4
        }}
      >
        Email Reply Generator
      </Typography>

      <Box sx={{ mt: 3 }}>

        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          placeholder="Enter email content here..."
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 3 }}
        />

        <FormControl fullWidth sx={{ mb: 3 }}>

          <InputLabel>
            Tone (Optional)
          </InputLabel>

          <Select
            value={tone}
            label="Tone (Optional)"
            onChange={(e) => setTone(e.target.value)}
          >

            <MenuItem value="">
              None
            </MenuItem>

            <MenuItem value="professional">
              Professional
            </MenuItem>

            <MenuItem value="friendly">
              Friendly
            </MenuItem>

            <MenuItem value="casual">
              Casual
            </MenuItem>

          </Select>

        </FormControl>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          fullWidth
        >

          {
            loading
              ? <CircularProgress size={24} />
              : 'Generate Reply'
          }

        </Button>

      </Box>

      {
        error && (
          <Typography color="error" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )
      }

      {
        generatedReply && (
          <Box sx={{ mt: 4 }}>

            <Typography
              variant="h5"
              gutterBottom
            >
              Generated Reply:
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={6}
              variant="outlined"
              value={generatedReply}
              inputProps={{ readOnly: true }}
            />

            <Button
              variant="outlined"
              sx={{ mt: 2 }}
              onClick={() =>
                navigator.clipboard.writeText(generatedReply)
              }
            >
              Copy to Clipboard
            </Button>

          </Box>
        )
      }

    </Container>
  );
}

export default App;