import React from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";

import GoogleIcon from '@mui/icons-material/Google';
 import AppleIcon from '@mui/icons-material/Apple'; 
import FacebookIcon from '@mui/icons-material/Facebook'
export default function LoginPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url('/src/assets/images/bus-tracking.png')`, 
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0,0,0,0.5)", 
        },
      }}
    >
      <Container
        maxWidth="xs"
        sx={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Box
          sx={{
            p: 4,
            borderRadius: 3,
            bgcolor: "rgba(255,255,255,0.85)",
            boxShadow: 5,
            width: "100%",
          }}
        >
          <Typography variant="h5" align="center" gutterBottom>
            Login
          </Typography>
          <TextField fullWidth label="Username" margin="normal" />
          <TextField fullWidth type="password" label="Password" margin="normal" />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2, mb: 2 }}
          >
            Login
          </Button>

          <Typography align="center" variant="body2" sx={{ mb: 2 }}>
            Or login with
          </Typography>

          {/* Social login buttons horizontally */}
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="outlined" color="error">
             <GoogleIcon/>
            </Button>
            <Button variant="outlined" color="primary">
              <FacebookIcon></FacebookIcon>
            </Button>
            <Button variant="outlined" color="inherit">
              <AppleIcon/>
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
